import { gql } from "@apollo/client";

export const REQUEST_CREDIT = gql`
    mutation RequestCredit(
        $clientName: String!
        $clientIdentifier: String!
        $amount: Float!
        $interestRate: Float!
        $termMonths: Int!
        $category: CreditCategory!
        $notes: String!
    ) {
        requestCredit(
            clientName: $clientName
            clientIdentifier: $clientIdentifier
            amount: $amount
            interestRate: $interestRate
            termMonths: $termMonths
            category: $category
            notes: $notes
        ) {
            id
            clientName
            amount
            category
            status
        }
    }
`;
