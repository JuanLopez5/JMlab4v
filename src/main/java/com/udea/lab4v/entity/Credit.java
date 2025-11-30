package com.udea.lab4v.entity;

import lombok.*;
import javax.persistence.*;
import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "credit")
public class Credit {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String clientName;
    private String clientIdentifier;

    private Double amount;
    private Double interestRate;
    private Integer termMonths;

    @Enumerated(EnumType.STRING)
    private CreditCategory category;

    @Enumerated(EnumType.STRING)
    private CreditStatus status;

    private LocalDateTime requestedAt;
    private LocalDateTime decisionAt;
    private String notes;
}
