// Standalone Amadeus API test
const Amadeus = require('amadeus');

const amadeus = new Amadeus({
  clientId: process.env.AMADEUS_CLIENT_ID,
  clientSecret: process.env.AMADEUS_CLIENT_SECRET,
  hostname: 'test'
});

async function testFlightSearch() {
  console.log('Testing Amadeus API...\n');

  try {
    const response = await amadeus.shopping.flightOffersSearch.get({
      originLocationCode: 'JFK',
      destinationLocationCode: 'LAX',
      departureDate: '2026-01-15',
      adults: '1',
      max: '5'
    });

    console.log('SUCCESS! Found', response.data.length, 'flights\n');

    // Show first result
    if (response.data.length > 0) {
      const flight = response.data[0];
      console.log('Sample flight:');
      console.log('  Price:', flight.price.currency, flight.price.grandTotal);
      console.log('  Airline:', flight.validatingAirlineCodes.join(', '));

      const itinerary = flight.itineraries[0];
      const firstSeg = itinerary.segments[0];
      const lastSeg = itinerary.segments[itinerary.segments.length - 1];

      console.log('  Route:', firstSeg.departure.iataCode, '->', lastSeg.arrival.iataCode);
      console.log('  Duration:', itinerary.duration);
      console.log('  Stops:', itinerary.segments.length - 1);
    }

    return true;
  } catch (error) {
    console.error('ERROR:', error.description || error.message);
    if (error.response) {
      console.error('Response:', JSON.stringify(error.response.result, null, 2));
    }
    return false;
  }
}

testFlightSearch();
