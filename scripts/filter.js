export { filter };
function filter( config = {} ) {
	/**
	 * Simple character matching filter for table cell text.
	 * Displays the element with class "filter.noResultsClass" when nothing matches.
	 */
	filter.tableID = config.tableID;
	filter.filterID = config.filterID;
	filter.noResultsClass = config.noResultsClass;

	// Register event handler
	document.getElementById( filter.filterID ).addEventListener( 'input', filter );

	// Callback
	function filter( event ) {
		const rows = document.querySelectorAll( `#${filter.tableID} tbody > tr:not( .${filter.noResultsClass} )` );
		for ( const row of rows ) {
			const match = testCells( row, event.target.value );
			if ( match ) {
				row.classList.remove( 'hidden' );
			} else {
				row.classList.add( 'hidden' );
			}
			if ( match && event.target.value ) {
				row.classList.add( 'filtered' );
			} else {
				row.classList.remove( 'filtered' );
			}
		};
		const noResults = document.querySelector( `#${filter.tableID} tbody > tr.${filter.noResultsClass}` );
		if ( ! document.querySelectorAll( `#${filter.tableID} tbody > tr:not( .${filter.noResultsClass} ):not( .hidden )` ).length ) {
			noResults.classList.remove( 'hidden' );
		} else {
			noResults.classList.add( 'hidden' );
		}
	};

	// Helper
	function testCells( row, data ) {
		const cells = row.querySelectorAll( 'td' );
		for ( const cell of cells ) {
			if ( cell.innerHTML.toUpperCase().includes( data.toUpperCase() ) ) {
				return true;
			}
		};
		return false;
	}
}