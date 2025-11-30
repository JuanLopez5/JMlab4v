import { gql } from '@apollo/client';

export const GET_ALL_CREDITS = gql`
    query GetAllCredits {
        allCredits {
            id
            clientName
            amount
            category
            status
        }
    }
`;