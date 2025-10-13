package com.example.HRM.Controller;

import com.example.HRM.DTO.SalaryDTO;
import com.example.HRM.Entity.Salary;
import com.example.HRM.Service.SalaryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.text.DecimalFormat;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/salary")
public class SalaryController {

    @Autowired
    private SalaryService salaryService;

    private static final DecimalFormat df = new DecimalFormat("#,##0");

    @PostMapping("/create")
    public ResponseEntity<?> createSalary(@RequestBody SalaryDTO dto) {
        try {
            Salary salary = salaryService.createSalary(dto);

            return ResponseEntity.ok(
                    Map.of(
                            "message", "Salary created Successfully",
                            "empId", salary.getEmpId(),
                            "empName", salary.getEmpName(),
                            "grossSalary", salary.getGrossSalary(),
                            "totalDeductions", salary.getTotalDeductions(),
                            "netPayable", salary.getNetPayable()
                    )
            );

        } catch (RuntimeException ex) {
            return ResponseEntity.badRequest().body(
                    Map.of(
                            "message", ex.getMessage(),
                            "status", "Failed"
                    )
            );
        }
    }


    @GetMapping("/all")
    public ResponseEntity<List<Salary>> getAllSalaries() {
        return ResponseEntity.ok(salaryService.getAllSalaries());
    }

    @GetMapping("/employee/{empId}")
    public ResponseEntity<List<Salary>> getSalaryByEmployee(@PathVariable String empId) {
        return ResponseEntity.ok(salaryService.getSalaryByEmployee(empId));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateSalary(@PathVariable Long id, @RequestBody SalaryDTO dto) {
        Salary salary = salaryService.updateSalary(id, dto);

        return ResponseEntity.ok(
                Map.of(
                        "message", "Salary Updated Successfully",
                        "empId", salary.getEmpId(),
                        "empName", salary.getEmpName(),
                        "grossSalary", salary.getGrossSalary(),
                        "totalDeductions", salary.getTotalDeductions(),
                        "netPayable", salary.getNetPayable()
                )
        );
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteSalary(@PathVariable Long id) {
        Salary deletedSalary = salaryService.deleteSalary(id);

        return ResponseEntity.ok(
                Map.of(
                        "message", "Salary Deleted Successfully",
                        "empId", deletedSalary.getEmpId(),
                        "empName", deletedSalary.getEmpName()
                )
        );
    }

    @GetMapping("/month/{salaryMonth}")
    public ResponseEntity<List<Salary>> getSalaryByMonth(@PathVariable String salaryMonth) {
        return ResponseEntity.ok(salaryService.getSalariesByMonth(salaryMonth));
    }


    //Payslip Calculation


    @PostMapping("/calculate")
    public ResponseEntity<?> calculatePayslip(@RequestBody SalaryDTO dto) {
        try {
            Salary salary = salaryService.calculateAndSavePayslip(dto);

            Map<String, Object> response = new LinkedHashMap<>();
            response.put("message", "Salary created Successfully");
            response.put("empId", salary.getEmpId());
            response.put("empName", salary.getEmpName());
            response.put("salaryMonth", salary.getSalaryMonth());
            response.put("daysInMonth", salary.getDaysInMonth());
            response.put("daysPayable", salary.getDaysPayable());
            response.put("lop", salary.getLop());

            // Earnings Breakdown (Actual & Current)
            Map<String, Map<String, String>> earnings = new LinkedHashMap<>();
            earnings.put("Basic", Map.of(
                    "actual", df.format(salary.getBasicActual()),
                    "current", df.format(salary.getBasic())));
            earnings.put("HRA", Map.of(
                    "actual", df.format(salary.getHraActual()),
                    "current", df.format(salary.getHra())));
            earnings.put("CCA", Map.of(
                    "actual", df.format(salary.getCcaActual()),
                    "current", df.format(salary.getCca())));
            earnings.put("Conveyance Allowance", Map.of(
                    "actual", df.format(salary.getConveyanceActual()),
                    "current", df.format(salary.getConveyance())));
            earnings.put("Medical Allowance", Map.of(
                    "actual", df.format(salary.getMedicalAllowanceActual()),
                    "current", df.format(salary.getMedicalAllowance())));
            earnings.put("Special Allowance", Map.of(
                    "actual", df.format(salary.getSpecialAllowanceActual()),
                    "current", df.format(salary.getSpecialAllowance())));
            earnings.put("Car Fuel Reimbursement", Map.of(
                    "actual", "0",
                    "current", df.format(salary.getCarFuelReimbursement())));
            earnings.put("Statutory Bonus", Map.of(
                    "actual", "0",
                    "current", df.format(salary.getStatutoryBonus())));
            earnings.put("Incentive", Map.of(
                    "actual", "0",
                    "current", df.format(salary.getIncentive())));
            earnings.put("Leave Encashment", Map.of(
                    "actual", "0",
                    "current", df.format(salary.getLeaveEncashment())));
            earnings.put("Other Income", Map.of(
                    "actual", "0",
                    "current", df.format(salary.getOtherIncome())));

            response.put("earnings", earnings);

            // Deductions Breakdown
            Map<String, Object> deductions = new LinkedHashMap<>();
            deductions.put("PF", df.format(salary.getPf()));
            deductions.put("VPF", df.format(salary.getVpf()));
            deductions.put("ESI", df.format(salary.getEsi()));
            deductions.put("Professional Tax", df.format(salary.getProfessionalTax()));
            deductions.put("KCC", df.format(salary.getKcc()));
            deductions.put("Income Tax", df.format(salary.getIncomeTax()));
            deductions.put("Loan Deduction", df.format(salary.getLoanDeduction()));
            deductions.put("Cab Deduction", df.format(salary.getCabDeduction()));
            deductions.put("Food Deduction", df.format(salary.getFoodDeduction()));
            deductions.put("Insurance", df.format(salary.getInsurance()));
            deductions.put("Labour Welfare Fund", df.format(salary.getLabourWelfareFund()));
            deductions.put("Other Deduction", df.format(salary.getOtherDeduction()));

            response.put("deductions", deductions);

            // Totals
            Map<String, Map<String, String>> grossSalary = new LinkedHashMap<>();
            grossSalary.put("Gross Salary", Map.of(
                    "actual", df.format(
                            salary.getBasicActual()
                                    + salary.getHraActual()
                                    + salary.getCcaActual()
                                    + salary.getConveyanceActual()
                                    + salary.getMedicalAllowanceActual()
                                    + salary.getSpecialAllowanceActual()
                    ),
                    "current", df.format(salary.getGrossSalary())
            ));

            response.put("grossSalary", grossSalary);

            response.put("totalDeductions", df.format(salary.getTotalDeductions()));
            response.put("netPayable", df.format(salary.getNetPayable()));

            return ResponseEntity.ok(response);

        } catch (RuntimeException ex) {
            return ResponseEntity.badRequest().body(
                    Map.of("message", ex.getMessage(), "status", "Failed")
            );
        }
    }

}
