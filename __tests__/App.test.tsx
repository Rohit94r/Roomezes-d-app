import React from 'react';
import { render } from '@testing-library/react-native';
import { Text } from 'react-native';

// Simple sanity test since we don't have the full context of the app structure yet
// and we want to ensure the test runner works.
describe('Sanity Check', () => {
    it('renders correctly', () => {
        const { getByText } = render(<Text>Hello World</Text>);
        expect(getByText('Hello World')).toBeTruthy();
    });
});
