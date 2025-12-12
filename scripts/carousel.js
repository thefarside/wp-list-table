export { carousel };
function carousel( config = {} ) {
	/**
	 * Displays table rows as cards in a carousel when specified media rule is matched.
	 * Supports sortable columns and cell filtering.
	 */
	carousel.mediaRule = config.mediaRule;
	carousel.tableID = config.tableID;
	carousel.filterID = config.filterID;
	carousel.previousClass = config.previousClass;
	carousel.nextClass = config.nextClass;
	carousel.rowsSelector = config.rowsSelector;
	carousel.currentCard = config.currentCard || null;
	carousel.cards = [];
	carousel.filtered = false;

	// Register event handlers
	if ( window.matchMedia( carousel.mediaRule ).matches ) {
		window.addEventListener( 'load', load );
	}
	window.matchMedia( carousel.mediaRule ).addEventListener( 'change', media );
	function media( event ) {
		if ( event.matches ) {
			reload();
		} else {
			unload();
		}
	}
	function load() {
		document.getElementById( carousel.filterID ).addEventListener( 'input', filter );
		document.querySelector( `.${carousel.previousClass}` ).addEventListener( 'click', previous );
		document.querySelector( `.${carousel.nextClass}` ).addEventListener( 'click', next );
		document.querySelectorAll( `#${carousel.tableID} thead > tr th a:has( .sorting-indicators )` ).forEach( function( column ) {
			column.addEventListener( 'click', sort );
		} );
		reloadCards();
		let selectedCard = carousel.cards[0];
		for ( const card of carousel.cards ) {
			hideCard( card );
			if ( card === carousel.currentCard ) {
				selectedCard = carousel.currentCard;
			}
		}
		if ( selectedCard ) {
			showCard( selectedCard );
			carousel.currentCard = selectedCard;
		}
		resize();
	}
	function reload() {
		if ( document.getElementById( carousel.filterID ).value ) {
			carousel.filtered = true;
		} else {
			carousel.filtered = false;
			carousel.currentCard = null;
		}
		load();
	}
	function unload() {
		document.getElementById( carousel.filterID ).removeEventListener( 'input', filter );
		document.querySelector( `.${carousel.previousClass}` ).removeEventListener( 'click', previous );
		document.querySelector( `.${carousel.nextClass}` ).removeEventListener( 'click', next );
		document.querySelectorAll( `#${carousel.tableID} thead > tr th a:has( .sorting-indicators )` ).forEach( function( column ) {
			column.removeEventListener( 'click', sort );
		} );
		for ( const card of carousel.cards ) {
			showCard( card );
			card.classList.remove( 'flex' );
		}
		document.getElementById( carousel.filterID ).dispatchEvent( new Event( 'input' ) );
		resize( true );
	}

	// Callbacks
	function filter( event ) {
		resize( true );
		if ( event.target.value ) {
			for ( const card of carousel.cards ) {
				hideCard( card );
			}
			carousel.filtered = true;
			reloadCards();
			if ( ! carousel.cards.length ) {
				return;
			}
			let selectedCard = carousel.cards[0];
			for ( const card of carousel.cards ) {
				hideCard( card );
				if ( card === carousel.currentCard ) {
					selectedCard = carousel.currentCard;
				}
			}
			showCard( selectedCard );
			carousel.currentCard = selectedCard;
		} else {
			carousel.filtered = false;
			reloadCards();
			for ( const card of carousel.cards ) {
				hideCard( card );
			}
			showCard( carousel.cards[0] );
			carousel.currentCard = carousel.cards[0];
		}
		resize();
	}
	function previous() {
		resize( true );
		if ( ! carousel.cards.length ) {
			return;
		}
		let cardIndex = Array.from( carousel.cards ).indexOf( carousel.currentCard );
		hideCard( carousel.cards[cardIndex] );
		cardIndex--;
		if ( cardIndex < 0 ) {
			cardIndex = carousel.cards.length - 1;
		}
		showCard( carousel.cards[cardIndex] );
		carousel.currentCard = carousel.cards[cardIndex];
		resize();
	}
	function next() {
		resize( true );
		if ( ! carousel.cards.length ) {
			return;
		}
		let cardIndex = Array.from( carousel.cards ).indexOf( carousel.currentCard );
		hideCard( carousel.cards[cardIndex] );
		cardIndex++;
		if ( cardIndex > carousel.cards.length - 1 ) {
			cardIndex = 0;
		}
		showCard( carousel.cards[cardIndex] );
		carousel.currentCard = carousel.cards[cardIndex];
		resize();
	}
	function sort() {
		resize( true );
		reloadCards();
		if ( ! carousel.cards.length ) {
			return;
		}
		hideCard( carousel.cards[Array.from( carousel.cards ).indexOf( carousel.currentCard )] );
		showCard( carousel.cards[0] );
		carousel.currentCard = carousel.cards[0];
		resize();
	}

	// Helpers
	function reloadCards() {
		const cards = document.querySelectorAll( `#${carousel.tableID} ${carousel.rowsSelector}` );
		if ( carousel.filtered ) {
			const filteredCards = Array.from( cards ).filter( card => card.classList.contains( 'filtered' ) );
			carousel.cards = filteredCards;
		} else {
			carousel.cards = cards;
		}
	}
	function hideCard( card ) {
		card.classList.remove( 'flex' );
		card.classList.add( 'hidden' );
	}
	function showCard( card ) {
		card.classList.add( 'flex' );
		card.classList.remove( 'hidden' );
	}
	function resize( clear = false ) {
		for ( const cell of carousel.currentCard.cells ) {
			const cellHeight = cell.getBoundingClientRect().height;
			const header = document.querySelector( `#${carousel.tableID} thead > tr > th:nth-of-type( ${ cell.cellIndex + 1 } )` );
			const headerlHeight = header.getBoundingClientRect().height;
			if ( clear === true ) {
				header.removeAttribute( 'height' );
				cell.removeAttribute( 'height' );
			} else {
				if ( headerlHeight < cellHeight ) {
					header.height = cellHeight;
				} else {
					cell.height = headerlHeight;
				}
			}
		}
	}
}