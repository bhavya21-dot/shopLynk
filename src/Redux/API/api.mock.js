import MockAdapter from 'axios-mock-adapter';
import { apiClient, APIs } from './apis'; // Adjust this path to your actual api file

// This hooks into your existing apiClient and intercepts all outgoing requests
const mock = new MockAdapter(apiClient, { delayResponse: 1000 }); // 1-second delay to simulate network lag

export const setupMockAPI = () => {
  console.log('--- MOCK API LAYER INITIALIZED ---');

  // 1. Mock Successful Login
  mock.onPost(APIs.LOGIN).reply(config => {
    // Optional: You can inspect what the UI sent by looking at config.data
    return [
      200,
      {
        status: 'SUCCESS',
        token: 'mock-jwt-token-xyz-12345',
        user: {
          id: 'usr_999',
          name: 'Intern',
          email: 'test@company.com',
          phone: '1234567890',
          balance: '5000',
          lng: 'en',
        },
      },
    ];
  });

  // 2. Mock Failed Login (Uncomment this when you want to test the FAILED alert UI flow)

  //   mock.onPost(APIs.LOGIN).reply(401, {
  //     status: 'FAILED',
  //     message: 'Invalid email or password combination.',
  //   });
};
