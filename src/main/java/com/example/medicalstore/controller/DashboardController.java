package com.example.medicalstore.controller;

import com.example.medicalstore.service.CustomerService;
import com.example.medicalstore.service.MedicineService;
import com.example.medicalstore.service.SaleService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    private final MedicineService medicineService;
    private final CustomerService customerService;
    private final SaleService saleService;

    public DashboardController(MedicineService medicineService, CustomerService customerService, SaleService saleService) {
        this.medicineService = medicineService;
        this.customerService = customerService;
        this.saleService = saleService;
    }

    @GetMapping
    public Map<String, Long> getDashboardStats() {
        Map<String, Long> stats = new HashMap<>();
        stats.put("totalMedicines", (long) medicineService.getAllMedicines().size());
        stats.put("totalCustomers", (long) customerService.getAllCustomers().size());
        stats.put("totalSalesToday", saleService.getSalesCountToday());
        return stats;
    }
}
