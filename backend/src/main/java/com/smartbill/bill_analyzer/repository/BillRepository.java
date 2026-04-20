package com.smartbill.bill_analyzer.repository;

import com.smartbill.bill_analyzer.entity.Bill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.UUID;
import java.util.List;

@Repository
public interface BillRepository extends JpaRepository<Bill, UUID> {
    List<Bill> findByUserId(UUID userId);
}
