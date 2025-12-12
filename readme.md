# wp-list-table
### Introduction
I wrote this library to add WP_List_Table like functionality to tables generated without using the class. My reasoning being [WP_List_Table isn't recommend for developer use](https://developer.wordpress.org/reference/classes/wp_list_table/#usage) and frankly having to reload the page to apply filters is pretty ~~annoying~~ dated UX design.

I think this is a useful solution to anyone who want's to quickly roll out a wp-esque table with some advanced UI features without the overhead you'd typically find in other solutions.

In a nutshell the library consists of 5 modules:
- Sort (column sorting)
- Filter (cell text matching)
- CSV (filter based csv export)
- Carousel (displays rows as navigatable cards for small resolution support)
- Tooltip (entirely css, add's tooltip support for links)

I suppose it's still missing pagination and actions support, I imagine I'll end up creating those modules when the need arises, so stay tuned if those features seem important to you.

Without further ado...
## Implementation
You'll need to enqueue a script using the new-ish [wp_enqueue_script_module](https://developer.wordpress.org/reference/functions/wp_enqueue_script_module/) function, then import whatever modules you want into that to initialize them.
#### Enqueue
```php
wp_enqueue_script_module( 'your-plugin', plugin_dir_url( __DIR__ ) . 'scripts/custom.js', array(), false );
wp_enqueue_style( 'your-plugin', plugin_dir_url( __DIR__ ) . 'styles/custom.css' );
```
#### custom.js
```javascript
	import { sort } from './sort.js';
	import { filter } from './filter.js';
	import { csv } from './csv.js';
	import { carousel } from './carousel.js';

	const config = {};

	config.sort = {};	
	config.sort.tableID = 'my-table';
	config.sort.rowsSelector = 'tbody > tr:not( .not-found )';
	sort( config.sort );

	config.filter = {};	
	config.filter.tableID = 'my-table';
	config.filter.filterID = 'my-filter';
	config.filter.noResultsClass = 'not-found';
	filter( config.filter );

	config.csv = {};
	config.csv.tableID = 'my-table';
	config.csv.downloadID = 'download';
	config.csv.filename = 'my-tables-data';
	config.csv.rowsSelector = 'tr:not( .hidden ):not( .not-found ), tbody:has( .flex ):not( :has( .filtered ) ) tr:not( .not-found ), tr.filtered:not( .not-found )';
	csv( config.csv );

	config.carousel = {};
	config.carousel.mediaRule = '( width <= 960px )';
	config.carousel.tableID = 'my-table';
	config.carousel.filterID = 'my-filter';
	config.carousel.previousClass = 'previous';
	config.carousel.nextClass = 'next';
	config.carousel.rowsSelector = 'tbody > tr:not( .not-found )';
	carousel( config.carousel );
```
#### custom.css
```css
	@import 'sort.css';
	@import 'filter.css';
	@import 'tooltip.css';
	@import 'carousel.css';
```
Easy peasy!
## Demo/Screenshots
[Demo](https://thefarside.github.io/wp-list-table)

Sort:

![](https://thefarside.github.io/wp-list-table/screenshots/sort.png)

Filter:

![](https://thefarside.github.io/wp-list-table/screenshots/filter.png)

CSV:

![](https://thefarside.github.io/wp-list-table/screenshots/csv.png)

Carousel:

![](https://thefarside.github.io/wp-list-table/screenshots/carousel.png)

Tooltip:

![](https://thefarside.github.io/wp-list-table/screenshots/tooltip.png)