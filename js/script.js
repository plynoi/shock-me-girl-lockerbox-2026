/**
 * Main script for the BNK48 Locker Box Schedule application.
 * Handles loading data, displaying it in a table, and filtering results.
 */

document.addEventListener('DOMContentLoaded', async () => {
  // --- SETUP: Find elements on the page ---

  // Get references to the filter dropdowns and the table body where data will be displayed
  const activityFilter = document.getElementById('activityFilter');
  const memberFilter = document.getElementById('memberFilter');
  const plynoiToggle = document.getElementById('plynoiToggle');
  const tableBody = document.querySelector('table tbody');
  const headers = document.querySelectorAll('th[data-sort]');

  // --- DATA STORAGE ---

  // Variables to store our raw data and a 'cache' (shortcut) of the table rows 
  // for much faster filtering later.
  let allScheduleData = []; // Full list from the JSON file
  let scheduleData = [];    // Currently active list (filtered by Plynoi toggle)
  let rowCache = [];
  let currentSort = { column: null, direction: 'asc' };

  /**
   * Download the schedule data from our JSON file and show it on the page.
   */
  async function loadSchedule() {
    try {
      // Attempt to fetch the data file
      const response = await fetch('js/schedule.json');

      // If the file wasn't found or there was a server error, stop here
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      // Convert the raw file data into a JavaScript list (array)
      allScheduleData = await response.json();

      // Apply the initial schedule selection (standard vs plynoi)
      applyScheduleSelection();
    } catch (error) {
      // If there's a network error or the file is broken, show an error message to the user
      console.error('Error loading schedule:', error);
      tableBody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align:center; padding: 20px;">
            Error loading schedule. Please refresh the page or try again later.
          </td>
        </tr>`;
    }
  }

  /**
   * Switch between the full schedule and the Plynoi-only filtered schedule.
   */
  function applyScheduleSelection() {
    const isPlynoi = plynoiToggle.checked;

    if (isPlynoi) {
      // Filter only items marked for the Plynoi schedule
      scheduleData = allScheduleData.filter(item => item.plynoi_schedule === true);
    } else {
      // Use the full list
      scheduleData = [...allScheduleData];
    }

    // Update the member filter options based on what's available in the current set
    updateMemberFilterOptions();

    // Reset sort state and show the data (sorted by time by default)
    currentSort = { column: null, direction: 'asc' };
    sortData('time');
  }

  /**
   * Update the member filter options dynamically.
   */
  function updateMemberFilterOptions() {
    // Get unique members from the current scheduleData
    const members = [...new Set(scheduleData.map(item => item.member))].sort();

    let optionsHtml = '<option value="all">All Members</option>';
    members.forEach(member => {
      optionsHtml += `<option value="${member}">${member}</option>`;
    });

    memberFilter.innerHTML = optionsHtml;
  }

  /**
   * Take our list of data and build the HTML rows to show in the table.
   * @param {Array} data - The list of schedule objects.
   */
  function renderTable(data) {
    // STEP 1: Build the HTML for all rows as one long string.
    const rowsHtml = data.map((item) => {
      // Choose a different CSS color class based on the activity type
      let activityClass = 'activity-m-r'; // Default
      if (item.activity === '2-Shot') {
        activityClass = 'activity-2shot';
      } else if (item.activity === 'Fansign') {
        activityClass = 'activity-fansign';
      }

      return `
        <tr>
          <td class="${activityClass}">${item.activity}</td>
          <td>${item.member}</td>
          <td>${item.round}</td>
          <td>${item.time}</td>
          <td>${item.closeTime}</td>
          <td><span class="lane-badge">${item.lane}</span></td>
        </tr>`;
    }).join('');

    // STEP 2: Update the table on the actual webpage.
    tableBody.innerHTML = rowsHtml;

    // STEP 3: Optimization - Save shortcuts for fast filtering.
    const rowElements = tableBody.querySelectorAll('tr');
    rowCache = data.map((item, index) => ({
      element: rowElements[index],
      activity: item.activity,
      member: item.member,
    }));

    // STEP 4: Apply current filters to the new rows
    updateFilters();
  }

  /**
   * Hide or show rows based on dropdown selections.
   */
  function updateFilters() {
    const activityValue = activityFilter.value;
    const memberValue = memberFilter.value;

    rowCache.forEach(({ element, activity, member }) => {
      const activityMatch = activityValue === 'all' || activity === activityValue;
      const memberMatch = memberValue === 'all' || member === memberValue;
      element.style.display = (activityMatch && memberMatch) ? '' : 'none';
    });
  }

  /**
   * Sort the schedule data by a specific column.
   */
  function sortData(column) {
    if (currentSort.column === column) {
      currentSort.direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
    } else {
      currentSort.column = column;
      currentSort.direction = 'asc';
    }

    scheduleData.sort((a, b) => {
      let valA = a[column];
      let valB = b[column];

      if (!isNaN(valA) && !isNaN(valB)) {
        valA = Number(valA);
        valB = Number(valB);
      }

      if (valA < valB) return currentSort.direction === 'asc' ? -1 : 1;
      if (valA > valB) return currentSort.direction === 'asc' ? 1 : -1;
      return 0;
    });

    headers.forEach(header => {
      header.classList.remove('sort-asc', 'sort-desc');
      if (header.dataset.sort === column) {
        header.classList.add(currentSort.direction === 'asc' ? 'sort-asc' : 'sort-desc');
      }
    });

    renderTable(scheduleData);
  }

  // --- START THE APPLICATION ---

  // 1. Run the initial data loading process
  await loadSchedule();

  // 2. Filter Listeners
  activityFilter.addEventListener('change', () => {
    if (activityFilter.value === 'Fansign') {
      memberFilter.value = 'Pancake';
    }
    updateFilters();
  });

  memberFilter.addEventListener('change', updateFilters);

  // 3. Schedule Toggle Listener
  plynoiToggle.addEventListener('change', applyScheduleSelection);

  // 4. Header Sorting Listeners
  headers.forEach(header => {
    header.addEventListener('click', () => {
      sortData(header.dataset.sort);
    });
  });
});
