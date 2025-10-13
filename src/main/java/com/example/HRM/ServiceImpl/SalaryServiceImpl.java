package com.example.HRM.ServiceImpl;

import com.example.HRM.DTO.SalaryDTO;
import com.example.HRM.Entity.Salary;
import com.example.HRM.Repository.SalaryRepository;
import com.example.HRM.Service.SalaryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class SalaryServiceImpl implements SalaryService {

    @Autowired
    private SalaryRepository salaryRepository;

    // 🔹 Create Salary
    @Override
    public Salary createSalary(SalaryDTO dto) {
        // ✅ Check if salary already exists for employee in same month
        List<Salary> existingSalaries = salaryRepository.findByEmpIdAndSalaryMonth(dto.getEmpId(), dto.getSalaryMonth());

        if (!existingSalaries.isEmpty()) {
            throw new RuntimeException(
                    String.format("Salary for EmpId: %s and Month: %s already exists. Only one salary entry is allowed per month.",
                            dto.getEmpId(), dto.getSalaryMonth())
            );
        }

        Salary salary = mapDTOToEntity(dto);

        // Calculate totals
        calculateSalaryTotals(salary);

        return salaryRepository.save(salary);
    }

    // 🔹 Get All Salaries
    @Override
    public List<Salary> getAllSalaries() {
        return salaryRepository.findAll();
    }

    // 🔹 Get Salaries by Employee
    @Override
    public List<Salary> getSalaryByEmployee(String empId) {
        return salaryRepository.findByEmpId(empId);
    }

    // 🔹 Update Salary
    @Override
    public Salary updateSalary(Long id, SalaryDTO dto) {
        Salary salary = salaryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Salary record not found"));

        // update fields
        updateEntityFromDTO(salary, dto);

        // recalc totals
        calculateSalaryTotals(salary);

        return salaryRepository.save(salary);
    }

    // 🔹 Delete Salary
    @Override
    public Salary deleteSalary(Long id) {
        Salary salary = salaryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Salary record not found"));
        salaryRepository.delete(salary);
        return salary;
    }

    // 🔹 Get by Month
    @Override
    public List<Salary> getSalariesByMonth(String salaryMonth) {
        String month = String.valueOf(LocalDate.parse(salaryMonth + "-01")); // expects "YYYY-MM"
        return salaryRepository.findBySalaryMonth(month);
    }

    // ---------------- HELPER METHODS ----------------

    private Salary mapDTOToEntity(SalaryDTO dto) {
        Salary salary = new Salary();
        updateEntityFromDTO(salary, dto);
        return salary;
    }

    private void updateEntityFromDTO(Salary salary, SalaryDTO dto) {
        salary.setEmpId(dto.getEmpId());
        salary.setEmpName(dto.getEmpName());
        salary.setDesignation(dto.getDesignation());
        salary.setLocation(dto.getLocation());
        salary.setDoj(dto.getDoj());
        salary.setUanNumber(dto.getUanNumber());
        salary.setPfNo(dto.getPfNo());

        // Earnings
        salary.setBasic(dto.getBasic());
        salary.setBasicActual(dto.getBasicActual());
        salary.setHra(dto.getHra());
        salary.setConveyance(dto.getConveyance());
        salary.setCca(dto.getCca());
        salary.setSpecialAllowance(dto.getSpecialAllowance());
        salary.setMedicalAllowance(dto.getMedicalAllowance());
        salary.setCarFuelReimbursement(dto.getCarFuelReimbursement());
        salary.setStatutoryBonus(dto.getStatutoryBonus());
        salary.setIncentive(dto.getIncentive());
        salary.setLeaveEncashment(dto.getLeaveEncashment());
        salary.setOtherIncome(dto.getOtherIncome());

        // Deductions
        salary.setPf(dto.getPf());
        salary.setVpf(dto.getVpf());
        salary.setEsi(dto.getEsi());
        salary.setProfessionalTax(dto.getProfessionalTax());
        salary.setKcc(dto.getKcc());
        salary.setIncomeTax(dto.getIncomeTax());
        salary.setLoanDeduction(dto.getLoanDeduction());
        salary.setCabDeduction(dto.getCabDeduction());
        salary.setFoodDeduction(dto.getFoodDeduction());
        salary.setInsurance(dto.getInsurance());
        salary.setLabourWelfareFund(dto.getLabourWelfareFund());
        salary.setOtherDeduction(dto.getOtherDeduction());

        // Bank + Month
        salary.setBankAccount(dto.getBankAccount());
        salary.setSalaryMonth(dto.getSalaryMonth());
        salary.setDaysInMonth(dto.getDaysInMonth());
        salary.setDaysPayable(dto.getDaysPayable());
        salary.setLop(dto.getLop());

        // ✅ Auto calculate LOP
        if (dto.getDaysInMonth() != null && dto.getDaysPayable() != null) {
            salary.setLop(dto.getDaysInMonth() - dto.getDaysPayable());
        } else {
            salary.setLop(0);
        }
    }

    private void calculateSalaryTotals(Salary salary) {
        double gross = safe(salary.getBasic()) +
                safe(salary.getHra()) +
                safe(salary.getConveyance()) +
                safe(salary.getCca()) +
                safe(salary.getSpecialAllowance()) +
                safe(salary.getMedicalAllowance()) +
                safe(salary.getCarFuelReimbursement()) +
                safe(salary.getStatutoryBonus()) +
                safe(salary.getIncentive()) +
                safe(salary.getLeaveEncashment()) +
                safe(salary.getOtherIncome());

        double deductions = safe(salary.getPf()) +
                safe(salary.getVpf()) +
                safe(salary.getEsi()) +
                safe(salary.getProfessionalTax()) +
                safe(salary.getKcc()) +
                safe(salary.getIncomeTax()) +
                safe(salary.getLoanDeduction()) +
                safe(salary.getCabDeduction()) +
                safe(salary.getFoodDeduction()) +
                safe(salary.getInsurance()) +
                safe(salary.getLabourWelfareFund()) +
                safe(salary.getOtherDeduction());

        salary.setGrossSalary(gross);
        salary.setTotalDeductions(deductions);
        salary.setNetPayable(gross - deductions);
    }

    private double safe(Double value) {
        return value == null ? 0.0 : value;
    }


    //Payslip Calculation

    @Override
    public Salary calculateAndSavePayslip(SalaryDTO dto) {
        Salary salary = new Salary();

        // Copy details
        salary.setEmpId(dto.getEmpId());
        salary.setEmpName(dto.getEmpName());
        salary.setDesignation(dto.getDesignation());
        salary.setLocation(dto.getLocation());
        salary.setDoj(dto.getDoj());
        salary.setUanNumber(dto.getUanNumber());
        salary.setPfNo(dto.getPfNo());
        salary.setSalaryMonth(dto.getSalaryMonth());
        salary.setDaysInMonth(dto.getDaysInMonth());
        salary.setDaysPayable(dto.getDaysPayable());
        salary.setLop(dto.getDaysInMonth() - dto.getDaysPayable());
        salary.setBankAccount(dto.getBankAccount());
        salary.setYearSalary(dto.getYearSalary());

        int daysInMonth = dto.getDaysInMonth();
        int daysPayable = dto.getDaysPayable();

        // ===== Earnings (Actual) =====
        double perMonthSalary = dto.getYearSalary() / 12;

        double basicActual = perMonthSalary * 0.40;
        double hraActual = perMonthSalary * 0.20;
        double ccaActual = basicActual * 0.13;
        double conveyanceActual = 800.0;
        double medicalAllowanceActual = 1250.0;

        double specialAllowanceActual = perMonthSalary -
                (basicActual + hraActual + ccaActual + conveyanceActual + medicalAllowanceActual);

        // ===== Current (After LOP) =====
        double basic = (basicActual / daysInMonth) * daysPayable;
        double hra = (hraActual / daysInMonth) * daysPayable;
        double cca = (ccaActual / daysInMonth) * daysPayable;
        double conveyance = conveyanceActual; // fixed
        double medicalAllowance = (medicalAllowanceActual / daysInMonth) * daysPayable;
        double specialAllowance = (specialAllowanceActual / daysInMonth) * daysPayable;

        // Other incomes default
        double carFuelReimbursement = 0.0;
        double statutoryBonus = 0.0;
        double incentive = 0.0;
        double leaveEncashment = 0.0;
        double otherIncome = 0.0;

        // ===== Deductions =====
        double pf = 1800.0;
        double vpf = 0.0;
        double esi = 0.0;
        double professionalTax = 208.0;
        double kcc = 0.0;
        double incomeTax = 0.0;
        double loanDeduction = 0.0;
        double cabDeduction = 0.0;
        double foodDeduction = 0.0;
        double insurance = 0.0;
        double labourWelfareFund = 0.0;
        double otherDeduction = 0.0;

        // ===== Totals =====
        double grossEarnings = basic + hra + cca + conveyance + medicalAllowance + specialAllowance
                + carFuelReimbursement + statutoryBonus + incentive + leaveEncashment + otherIncome;

        double totalDeductions = pf + vpf + esi + professionalTax + kcc + incomeTax + loanDeduction
                + cabDeduction + foodDeduction + insurance + labourWelfareFund + otherDeduction;

        double netPayable = grossEarnings - totalDeductions;

        // ===== Save Current Values =====
        salary.setBasic(basic);
        salary.setHra(hra);
        salary.setCca(cca);
        salary.setConveyance(conveyance);
        salary.setMedicalAllowance(medicalAllowance);
        salary.setSpecialAllowance(specialAllowance);

        salary.setCarFuelReimbursement(carFuelReimbursement);
        salary.setStatutoryBonus(statutoryBonus);
        salary.setIncentive(incentive);
        salary.setLeaveEncashment(leaveEncashment);
        salary.setOtherIncome(otherIncome);

        salary.setBasicActual(basicActual);
        salary.setHraActual(hraActual);
        salary.setCcaActual(ccaActual);
        salary.setConveyanceActual(conveyanceActual);
        salary.setMedicalAllowanceActual(medicalAllowanceActual);
        salary.setSpecialAllowanceActual(specialAllowanceActual);

        // Deductions
        salary.setPf(pf);
        salary.setVpf(vpf);
        salary.setEsi(esi);
        salary.setProfessionalTax(professionalTax);
        salary.setKcc(kcc);
        salary.setIncomeTax(incomeTax);
        salary.setLoanDeduction(loanDeduction);
        salary.setCabDeduction(cabDeduction);
        salary.setFoodDeduction(foodDeduction);
        salary.setInsurance(insurance);
        salary.setLabourWelfareFund(labourWelfareFund);
        salary.setOtherDeduction(otherDeduction);

        // Totals
        salary.setGrossSalary(grossEarnings);
        salary.setTotalDeductions(totalDeductions);
        salary.setNetPayable(netPayable);

        // Save entity
        return salaryRepository.save(salary);
    }


}
