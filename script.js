
        // Get the search bar and the fixed header height (100px)
        var searchBar = document.getElementById("searchBar");
        var searchWrapper = document.getElementById("searchWrapper");
        
        // This is where the search box will be fixed (top of the viewport)
        const STICKY_TOP_POSITION = 100;

        // Calculate the offset (the point where the bar should become sticky)
        // We use the wrapper's position because the searchBar has margin.
        var stickyOffset = searchWrapper.offsetTop;

        function handleStickySearch() {
            // Check if the user has scrolled past the sticky offset point
            if (window.pageYOffset > stickyOffset) {
                // Add the sticky class to make it fixed
                searchBar.classList.add("sticky-search");
            } else {
                // Remove the sticky class to return it to its normal position
                searchBar.classList.remove("sticky-search");
            }
        }

        // Attach the function to the scroll event
        window.onscroll = handleStickySearch;
