//package com.example.HRM.Controller;
//
//import com.example.HRM.DTO.SettlementSalaryDTO;
//import com.example.HRM.Entity.SettlementSalary;
//import com.example.HRM.Service.SettlementSalaryService;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.*;
//
//import java.util.List;
//
//@RestController
//@RequestMapping("/api/settlement")
//@CrossOrigin(origins = "*")
//public class SettlementSalaryController {
//
//    @Autowired
//    private SettlementSalaryService settlementSalaryService;
//
//    @PostMapping("/calculate-and-save")
//    public ResponseEntity<?> calculateAndSave(@RequestBody SettlementSalaryDTO dto) {
//        return ResponseEntity.ok(settlementSalaryService.calculateSettlement(dto));
//    }
//
//    @GetMapping("/all")
//    public ResponseEntity<List<SettlementSalary>> getAllSettlementSalaries() {
//        return ResponseEntity.ok(settlementSalaryService.getAllSettlements());
//    }
//}
