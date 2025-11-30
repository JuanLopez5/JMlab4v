package com.udea.lab4v.repository;

import com.udea.lab4v.entity.Credit;
import com.udea.lab4v.entity.CreditCategory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CreditRepository extends JpaRepository<Credit, Long> {
    List<Credit> findByCategory(CreditCategory category);
    List<Credit> findByClientIdentifier(String clientIdentifier);
}

