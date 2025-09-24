// src/services/api.js

export async function fetchEvents() {
  // Mock data simulating response from backend
  return [
    { id: 1, name: 'Rock Concert', description: 'Amazing rock band live.' },
    { id: 2, name: 'Stand-up Comedy', description: 'Laugh out loud comedy show.' },
    { id: 3, name: 'Movie Premiere', description: 'Latest blockbuster movie.' },
  ];
}

export async function bookEvent(data) {
  // Simulate booking API response
  console.log('Mock booking data sent:', data);
  return { status: 'success', message: 'Event booked successfully!' };
}
