/**
 * Main script for the BNK48 Locker Box Schedule application.
 * Handles loading data, displaying it in a table, and filtering results.
 */

document.addEventListener('DOMContentLoaded', async () => {
  // --- SETUP: Find elements on the page ---

  // Get references to the filter dropdowns and the table body where data will be displayed
  const activityFilter = document.getElementById('activityFilter');
  const memberFilter = document.getElementById('memberFilter');
  const tableBody = document.querySelector('table tbody');
  const headers = document.querySelectorAll('th[data-sort]');

  // --- DATA STORAGE ---

  // Variables to store our raw data and a 'cache' (shortcut) of the table rows 
  // for much faster filtering later.
  let scheduleData = [];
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
      scheduleData = await response.json();

      // Now that we have the data, sort it by time (asc) and build the table
      sortData('time');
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
   * Take our list of data and build the HTML rows to show in the table.
   * @param {Array} data - The list of schedule objects (from our JSON file).
   */
  function renderTable(data) {
    // STEP 1: Build the HTML for all rows as one long string.
    // Doing this in memory first is much faster than updating the page for every single row.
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

    // STEP 2: Update the table on the actual webpage in one single operation.
    tableBody.innerHTML = rowsHtml;

    // STEP 3: Optimization - Save a "shortcut" to each row and its data.
    // This means when the user changes a filter later, the script doesn't have 
    // to search through the entire webpage again. It just looks at these shortcuts.
    const rowElements = tableBody.querySelectorAll('tr');
    rowCache = data.map((item, index) => ({
      element: rowElements[index], // The actual <tr> element on the page
      activity: item.activity, // The activity name for this row
      member: item.member, // The member name for this row
    }));

    // STEP 4: Apply current filters to the new rows
    updateFilters();
  }

  /**
   * Hide or show rows based on what the user selects in the dropdown menus.
   */
  function updateFilters() {
    // Get the current values selected in both dropdowns
    const activityValue = activityFilter.value;
    const memberValue = memberFilter.value;

    // Loop through our saved "shortcuts" instead of searching the whole table again.
    rowCache.forEach(({ element, activity, member }) => {
      // Check if the row matches the selected activity filter
      const activityMatch = activityValue === 'all' || activity === activityValue;

      // Check if the row matches the selected member filter
      const memberMatch = memberValue === 'all' || member === memberValue;

      // If BOTH filters match, show the row. Otherwise, hide it.
      element.style.display = (activityMatch && memberMatch) ? '' : 'none';
    });
  }

  /**
   * Sort the schedule data by a specific column.
   * @param {string} column - The key in the data object to sort by.
   */
  function sortData(column) {
    // Toggle direction if clicking the same column
    if (currentSort.column === column) {
      currentSort.direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
    } else {
      currentSort.column = column;
      currentSort.direction = 'asc';
    }

    // Sort the raw data array
    scheduleData.sort((a, b) => {
      let valA = a[column];
      let valB = b[column];

      // Convert to number if possible (for Round or Time comparison)
      if (!isNaN(valA) && !isNaN(valB)) {
        valA = Number(valA);
        valB = Number(valB);
      }

      if (valA < valB) return currentSort.direction === 'asc' ? -1 : 1;
      if (valA > valB) return currentSort.direction === 'asc' ? 1 : -1;
      return 0;
    });

    // Update header UI to show sort direction
    headers.forEach(header => {
      header.classList.remove('sort-asc', 'sort-desc');
      if (header.dataset.sort === column) {
        header.classList.add(currentSort.direction === 'asc' ? 'sort-asc' : 'sort-desc');
      }
    });

    // Re-render the table with sorted data
    renderTable(scheduleData);
  }

  // --- START THE APPLICATION ---

  // 1. Run the initial data loading process
  await loadSchedule();

  // 2. Start listening for when the user changes a dropdown menu
  activityFilter.addEventListener('change', () => {
    // If "Fansign" is selected, automatically switch the member filter to "Pancake"
    if (activityFilter.value === 'Fansign') {
      memberFilter.value = 'Pancake';
    }
    updateFilters();
  });

  memberFilter.addEventListener('change', updateFilters);

  // 3. Add click listeners for sorting to table headers
  headers.forEach(header => {
    header.addEventListener('click', () => {
      sortData(header.dataset.sort);
    });
  });
});
