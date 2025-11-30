package com.udea.lab4v.controller;

import com.udea.lab4v.entity.*;
import com.udea.lab4v.service.CreditService;
import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.MutationMapping;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.stereotype.Controller;


import java.util.List;

@Controller
public class CreditController {

    private final CreditService creditService;

    public CreditController(CreditService creditService) {
        this.creditService = creditService;
    }

    @QueryMapping
    public List<Credit> allCredits() {
        return creditService.listAllCredits();
    }

    @QueryMapping
    public Credit creditById(@Argument Long id) {
        return creditService.getCreditById(id);
    }

    @QueryMapping
    public List<Credit> creditsByCategory(@Argument CreditCategory category) {
        return creditService.listByCategory(category);
    }

    @MutationMapping
    public Credit requestCredit(@Argument String clientName,
                                @Argument String clientIdentifier,
                                @Argument Double amount,
                                @Argument Double interestRate,
                                @Argument Integer termMonths,
                                @Argument CreditCategory category,
                                @Argument String notes) {
        return creditService.createCredit(clientName, clientIdentifier, amount, interestRate, termMonths, category, notes);
    }

    @MutationMapping
    public Credit updateCreditStatus(@Argument Long id,
                                     @Argument CreditStatus status,
                                     @Argument String notes) {
        return creditService.updateStatus(id, status, notes);
    }

    @MutationMapping
    public Boolean deleteCredit(@Argument Long id) {
        creditService.deleteCredit(id);
        return true;
    }

}

