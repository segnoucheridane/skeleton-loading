/**
 * ============================================================
 * SKELETON LOADING DEMO
 * ============================================================
 * This script demonstrates a loading state pattern where:
 *  1. Page starts showing skeleton placeholders (loading state)
 *  2. After content loads, real content fades in (loaded state)
 *
 * The state is controlled via the data-state attribute on HTML elements.
 * CSS uses this attribute to show/hide appropriate content.
 *
 * In a real application:
 *  - Set data-state="loading" when your API fetch starts
 *  - Set data-state="loaded" inside the .then() or await block
 */

/**
 * Simulates the loading lifecycle:
 * 1. Sets data-state to "loading" (shows skeleton placeholders)
 * 2. Waits 1.8 seconds to simulate data fetching
 * 3. Sets data-state to "loaded" (shows real content with fade-in animation)
 */
function startDemo() {
  // Show loading state for card grid
  document.getElementById("card-grid").dataset.state = "loading";
  // Show loading state for profile card
  document.getElementById("profile-wrap").dataset.state = "loading";

  // Simulate a data fetch delay (1.8 seconds)
  setTimeout(function () {
    // Switch card grid to loaded state
    document.getElementById("card-grid").dataset.state = "loaded";
    // Switch profile card to loaded state
    document.getElementById("profile-wrap").dataset.state = "loaded";
  }, 1800);
}

// Attach click event listener to reload button to restart the demo
document.getElementById("reload-btn").addEventListener("click", startDemo);

// Run the demo automatically when the page loads
startDemo();