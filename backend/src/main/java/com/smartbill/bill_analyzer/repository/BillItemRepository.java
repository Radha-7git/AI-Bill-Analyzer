package com.smartbill.bill_analyzer.repository;

import java.util.UUID;
import com.smartbill.bill_analyzer.entity.BillItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BillItemRepository extends JpaRepository<BillItem, UUID> {

}
