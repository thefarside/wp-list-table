export { csv };
function csv( config = {} ) {
	/**
	 * Downloads table as a .csv file.
	 */
	csv.tableID = config.tableID;
	csv.downloadID = config.downloadID;
	csv.filename = config.filename;
	csv.delimiter = config.delimiter || ',';
	csv.rowsSelector = config.rowsSelector;

	// Register event handler
	document.getElementById( csv.downloadID ).addEventListener( 'click', download );

	// Callback
	function download() {
		const rows = document.querySelectorAll( `#${csv.tableID} ${csv.rowsSelector}` );
		const csvRows = [];
		for ( const row of rows ) {
			const csvCells = [];
			for ( const cell of row.cells ) {
				const contents = getFirstInnermostChild( cell ).innerHTML.trim().replace( /"/gm, '""' );
				csvCells.push( `"${contents}"` );
			}
			csvRows.push( csvCells.join( csv.delimiter ) );
		}
		const csvTable = csvRows.join( '\n' );
		const link = document.createElement( 'a' );
		link.download = `${csv.filename}.csv`;
		link.href = URL.createObjectURL( new Blob( [csvTable], { type: 'text/csv' } ) );
		link.click();
	}

	// Helper
	function getFirstInnermostChild( element ) {
		if ( element.children.length ) {
			return getFirstInnermostChild( element.children[0] );
		} else {
			return element;
		}
	}
}