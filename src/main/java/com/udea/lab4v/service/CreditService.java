package com.udea.lab4v.service;

import com.udea.lab4v.entity.*;
import com.udea.lab4v.repository.CreditRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class CreditService {

    private final CreditRepository creditRepository;

    public CreditService(CreditRepository creditRepository) {
        this.creditRepository = creditRepository;
    }

    public Credit createCredit(String clientName, String clientIdentifier, Double amount,
                               Double interestRate, Integer termMonths, CreditCategory category, String notes) {

        if (clientName == null || clientName.trim().isEmpty()) {
            throw new IllegalArgumentException("Client name cannot be empty");
        }
        if (clientIdentifier == null || clientIdentifier.trim().isEmpty()) {
            throw new IllegalArgumentException("Client identifier cannot be empty");
        }
        if (amount == null || amount <= 0) {
            throw new IllegalArgumentException("Amount must be greater than 0");
        }
        if (interestRate == null || interestRate <= 0) {
            throw new IllegalArgumentException("Interest rate must be greater than 0");
        }
        if (termMonths == null || termMonths <= 0) {
            throw new IllegalArgumentException("Term months must be greater than 0");
        }
        if (category == null) {
            throw new IllegalArgumentException("Credit category is required");
        }

        Credit c = new Credit();
        c.setClientName(clientName.trim());
        c.setClientIdentifier(clientIdentifier.trim());
        c.setAmount(amount);
        c.setInterestRate(interestRate);
        c.setTermMonths(termMonths);
        c.setCategory(category);
        c.setStatus(CreditStatus.PENDING);
        c.setRequestedAt(LocalDateTime.now());
        c.setNotes(notes);
        return creditRepository.save(c);
    }
    public Credit getCreditById(Long id) {
        return creditRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Credit not found"));
    }
    public List<Credit> listAllCredits() {
        return creditRepository.findAll();
    }
    public List<Credit> listByCategory(CreditCategory category) {
        return creditRepository.findByCategory(category);
    }
    public void deleteCredit(Long id) {
        if (!creditRepository.existsById(id)) {
            throw new RuntimeException("Credit not found");
        }
        creditRepository.deleteById(id);
    }
    public Credit updateStatus(Long id, CreditStatus newStatus, String notes) {

        if (newStatus == null) {
            throw new IllegalArgumentException("New status is required");
        }
        Credit c = getCreditById(id);
        c.setStatus(newStatus);
        c.setDecisionAt(LocalDateTime.now());
        if (notes != null && !notes.trim().isEmpty()) {
            c.setNotes(notes.trim());
        }
        return creditRepository.save(c);
    }
}
