// Handle Flight Search Form Submission
document.getElementById('flightSearchForm').addEventListener('submit', function(e) {
  e.preventDefault();
  // Get form values
  const from = document.getElementById('from').value.trim();
  const to = document.getElementById('to').value.trim();
  const departure = document.getElementById('departure').value;
  const returnDate = document.getElementById('return').value;
  const flightClass = document.getElementById('class').value;
  // Format message
  let msg = `Searching flights from ${from} to ${to} on ${departure}`;
  if (returnDate) msg += `, return on ${returnDate}`;
  msg += ` in ${flightClass} class.`;
  alert(msg);
}); 