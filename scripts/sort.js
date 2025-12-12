export { sort };
function sort( config = {} ) {
	/**
	 * Mirrors the WordPress list table sort using Javascript.
	 * Ref: /wp-admin/css/list-tables.css
	 */
	sort.tableID = config.tableID;
	sort.rowsSelector = config.rowsSelector;
	sort.currentColumn = null;

	// Register event handler
	document.querySelectorAll( `#${sort.tableID} thead > tr th a:has( .sorting-indicators )` ).forEach( function( column ) {
		column.addEventListener( 'click', sortColumn );
	} );

	// Callback
	function sortColumn( event ) {
		const currentColumn = event.target.closest( 'th' );
		setClass( currentColumn, sort.currentColumn );
		sort.currentColumn = currentColumn;
		const rows = Array.from( document.querySelectorAll( `#${sort.tableID} ${sort.rowsSelector}` ) );
		rows.sort( orderRows.bind( currentColumn.cellIndex, getDirection( currentColumn ) ) );
		for ( const row of rows ) {
			document.querySelector( `#${sort.tableID} tbody` ).appendChild( row );
		};
	}

	// Helpers
	function setClass( current, previous ) {
		if ( current.classList.contains( 'sortable' ) ) {
			current.classList.remove( 'sortable' );
			current.classList.add( 'sorted' );
		}
		if ( current.classList.contains( 'asc' ) ) {
			current.classList.remove( 'asc' );
			current.classList.add( 'desc' );
		} else {
			current.classList.remove( 'desc' );
			current.classList.add( 'asc' );
		}
		if ( previous && current !== previous ) {
			previous.classList.add( 'sortable' );
			previous.classList.remove( 'sorted' );
			previous.classList.remove( 'asc' );
			previous.classList.remove( 'desc' );
		}
	}
	function getDirection( element ) {
		if ( element.classList.contains( 'asc' ) ) {
			return 1;
		} else {
			return -1;
		}
	}
	function orderRows( direction, rowA, rowB ) {
		const columnIndex = this;
		const cellA = rowA.cells[columnIndex].textContent.toUpperCase();
		const cellB = rowB.cells[columnIndex].textContent.toUpperCase();
		if ( cellA < cellB ) {
			return -1 * direction;
		}
		if ( cellA > cellB ) {
			return 1 * direction;
		}
		if ( cellA === cellB ) {
			return 0 * direction;
		}
	}
}