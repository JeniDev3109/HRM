//package com.example.HRM.ServiceImpl;
//
//import com.example.HRM.DTO.SettlementSalaryDTO;
//import com.example.HRM.Entity.SettlementSalary;
//import com.example.HRM.Repository.SettlementSalaryRepository;
//import com.example.HRM.Service.SettlementSalaryService;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.stereotype.Service;
//
//import java.text.DecimalFormat;
//import java.time.Month;
//import java.time.YearMonth;
//import java.util.LinkedHashMap;
//import java.util.List;
//import java.util.Locale;
//import java.util.Map;
//
//@Service
//public class SettlementSalaryServiceImpl implements SettlementSalaryService {
//
//    @Autowired
//    private SettlementSalaryRepository settlementSalaryRepository;
//
//    private final DecimalFormat df = new DecimalFormat("#,##0.00");
//
//    @Override
//    public Map<String, Object> calculateSettlement(SettlementSalaryDTO dto) {
//        // 1️⃣ Month & Days Calculation
//        int monthNumber = parseMonth(dto.getMonth());
//        YearMonth yearMonth = YearMonth.of(dto.getYear(), monthNumber);
//        int daysInMonth = yearMonth.lengthOfMonth();
//
//        int totalDaysPayable = dto.getTotalDaysPayable();
//        int fullMonthDaysUsed = Math.min(totalDaysPayable, daysInMonth);
//        int extraDays = Math.max(0, totalDaysPayable - daysInMonth);
//        int lop = daysInMonth - fullMonthDaysUsed;
//
//        // 2️⃣ Basic Salary Calculations
//        double yearlySalary = dto.getYearlySalary();
//        double monthlySalary = yearlySalary / 12.0;
//        double perDaySalary = yearlySalary / 365.0;
//
//        // 3️⃣ Actual Earnings Breakdown
//        double basicActual = monthlySalary * 0.40;
//        double hraActual = monthlySalary * 0.20;
//        double ccaActual = basicActual * 0.13;
//        double conveyanceActual = 800.0;
//        double medicalAllowanceActual = 1250.0;
//        double specialAllowanceActual = monthlySalary - (basicActual + hraActual + ccaActual + conveyanceActual + medicalAllowanceActual);
//
//        // 4️⃣ Current Earnings Breakdown
//        double basic = (basicActual / daysInMonth) * fullMonthDaysUsed;
//        double hra = (hraActual / daysInMonth) * fullMonthDaysUsed;
//        double cca = (ccaActual / daysInMonth) * fullMonthDaysUsed;
//        double conveyance = conveyanceActual;
//        double medicalAllowance = (medicalAllowanceActual / daysInMonth) * fullMonthDaysUsed;
//        double specialAllowance = (specialAllowanceActual / daysInMonth) * fullMonthDaysUsed;
//
//        double carFuelReimbursement = 0.0;
//        double statutoryBonus = 0.0;
//        double incentive = 0.0;
//        double leaveEncashment = 0.0;
//        double otherIncome = 0.0;
//
//        double fullMonthAmount = basic + hra + cca + conveyance + medicalAllowance + specialAllowance;
//        double extraDaysAmount = extraDays * perDaySalary;
//        double grossEarnings = fullMonthAmount + extraDaysAmount +
//                carFuelReimbursement + statutoryBonus + incentive + leaveEncashment + otherIncome;
//
//        // 5️⃣ Deductions
//        double pf = 1800.0;
//        double vpf = 0.0;
//        double esi = 0.0;
//        double professionalTax = 208.0;
//        double kcc = 0.0;
//        double incomeTax = 0.0;
//        double loanDeduction = 0.0;
//        double cabDeduction = 0.0;
//        double foodDeduction = 0.0;
//        double insurance = 0.0;
//        double labourWelfareFund = 0.0;
//        double otherDeduction = 0.0;
//
//        double totalDeductions = pf + vpf + esi + professionalTax + kcc + incomeTax +
//                loanDeduction + cabDeduction + foodDeduction + insurance +
//                labourWelfareFund + otherDeduction;
//
//        double totalSettlementAmount = grossEarnings - totalDeductions;
//
//        // 6️⃣ Save to DB
//        SettlementSalary entity = new SettlementSalary();
//        entity.setEmpId(dto.getEmpId());
//        entity.setEmpName(dto.getEmpName());
//        entity.setDesignation(dto.getDesignation());
//        entity.setLocation(dto.getLocation());
//        entity.setDoj(dto.getDoj());
//        entity.setUanNumber(dto.getUanNumber());
//        entity.setPfNo(dto.getPfNo());
//        entity.setBankAccount(dto.getBankAccount());
//        entity.setMonth(dto.getMonth());
//        entity.setYear(dto.getYear());
//        entity.setDaysInMonth(daysInMonth);
//        entity.setTotalDaysPayable(totalDaysPayable);
//        entity.setFullMonthDaysUsed(fullMonthDaysUsed);
//        entity.setExtraDays(extraDays);
//
//        entity.setBasic(basic);
//        entity.setHra(hra);
//        entity.setCca(cca);
//        entity.setConveyance(conveyance);
//        entity.setMedicalAllowance(medicalAllowance);
//        entity.setSpecialAllowance(specialAllowance);
//        entity.setCarFuelReimbursement(carFuelReimbursement);
//        entity.setStatutoryBonus(statutoryBonus);
//        entity.setIncentive(incentive);
//        entity.setLeaveEncashment(leaveEncashment);
//        entity.setOtherIncome(otherIncome);
//
//        entity.setBasicActual(basicActual);
//        entity.setHraActual(hraActual);
//        entity.setCcaActual(ccaActual);
//        entity.setConveyanceActual(conveyanceActual);
//        entity.setMedicalAllowanceActual(medicalAllowanceActual);
//        entity.setSpecialAllowanceActual(specialAllowanceActual);
//
//        entity.setPf(pf);
//        entity.setVpf(vpf);
//        entity.setEsi(esi);
//        entity.setProfessionalTax(professionalTax);
//        entity.setKcc(kcc);
//        entity.setIncomeTax(incomeTax);
//        entity.setLoanDeduction(loanDeduction);
//        entity.setCabDeduction(cabDeduction);
//        entity.setFoodDeduction(foodDeduction);
//        entity.setInsurance(insurance);
//        entity.setLabourWelfareFund(labourWelfareFund);
//        entity.setOtherDeduction(otherDeduction);
//
//        entity.setTotalDeductions(totalDeductions);
//        entity.setYearlySalary(yearlySalary);
//        entity.setMonthlySalary(monthlySalary);
//        entity.setPerDaySalary(perDaySalary);
//        entity.setFullMonthAmount(fullMonthAmount);
//        entity.setExtraDaysAmount(extraDaysAmount);
//        entity.setTotalSettlementAmount(totalSettlementAmount);
//
//        settlementSalaryRepository.save(entity);
//
//        // 7️⃣ Build Response JSON
//        Map<String, Object> response = new LinkedHashMap<>();
//        response.put("message", "Salary created Successfully");
//        response.put("empId", dto.getEmpId());
//        response.put("empName", dto.getEmpName());
//        response.put("designation", dto.getDesignation());
//        response.put("location", dto.getLocation());
//        response.put("doj", dto.getDoj());
//        response.put("uanNumber", dto.getUanNumber());
//        response.put("pfNo", dto.getPfNo());
//        response.put("bankAccount", dto.getBankAccount());
////        response.put("salaryMonth", dto.getMonth() + "-" + dto.getYear());
//
//
//        response.put("month", dto.getMonth());
//        response.put("year", dto.getYear());
//        response.put("totalDaysPayable", totalDaysPayable);
//        response.put("fullMonthDaysUsed", fullMonthDaysUsed);
//        response.put("daysInMonth", daysInMonth);
//        response.put("extraDays", extraDays);
//        response.put("lop", lop);
//        response.put("yearlySalary", yearlySalary);
//        response.put("monthlySalary", monthlySalary);
//        response.put("perDaySalary", perDaySalary);
//
//        // Earnings section
//        Map<String, Object> earnings = new LinkedHashMap<>();
//        earnings.put("Basic", Map.of("current", format(basic), "actual", format(basicActual)));
//        earnings.put("HRA", Map.of("current", format(hra), "actual", format(hraActual)));
//        earnings.put("CCA", Map.of("current", format(cca), "actual", format(ccaActual)));
//        earnings.put("Conveyance Allowance", Map.of("current", format(conveyance), "actual", format(conveyanceActual)));
//        earnings.put("Medical Allowance", Map.of("current", format(medicalAllowance), "actual", format(medicalAllowanceActual)));
//        earnings.put("Special Allowance", Map.of("current", format(specialAllowance), "actual", format(specialAllowanceActual)));
//        earnings.put("Car Fuel Reimbursement", Map.of("current", "0", "actual", "0"));
//        earnings.put("Statutory Bonus", Map.of("current", "0", "actual", "0"));
//        earnings.put("Incentive", Map.of("current", "0", "actual", "0"));
//        earnings.put("Leave Encashment", Map.of("current", "0", "actual", "0"));
//        earnings.put("Other Income", Map.of("current", "0", "actual", "0"));
//        response.put("earnings", earnings);
//
//        // Deductions section
//        Map<String, Object> deductions = new LinkedHashMap<>();
//        deductions.put("PF", format(pf));
//        deductions.put("VPF", format(vpf));
//        deductions.put("ESI", format(esi));
//        deductions.put("Professional Tax", format(professionalTax));
//        deductions.put("KCC", format(kcc));
//        deductions.put("Income Tax", format(incomeTax));
//        deductions.put("Loan Deduction", format(loanDeduction));
//        deductions.put("Cab Deduction", format(cabDeduction));
//        deductions.put("Food Deduction", format(foodDeduction));
//        deductions.put("Insurance", format(insurance));
//        deductions.put("Labour Welfare Fund", format(labourWelfareFund));
//        deductions.put("Other Deduction", format(otherDeduction));
//        response.put("deductions", deductions);
//
//        // Gross Salary
//        Map<String, Object> grossSalary = new LinkedHashMap<>();
//        grossSalary.put("Gross Salary", Map.of(
//                "current", format(grossEarnings),
//                "actual", format(monthlySalary)
//        ));
//        response.put("grossSalary", grossSalary);
//
//        response.put("totalDeductions", format(totalDeductions));
//        response.put("totalSettlementAmount", format(totalSettlementAmount));
//
//        return response;
//    }
//
//    private String format(double value) {
//        return df.format(value);
//    }
//
//    @Override
//    public List<SettlementSalary> getAllSettlements() {
//        return settlementSalaryRepository.findAll();
//    }
//
//    private int parseMonth(String monthInput) {
//        monthInput = monthInput.trim().toUpperCase(Locale.ENGLISH);
//        if (monthInput.matches("\\d+")) {
//            return Integer.parseInt(monthInput);
//        }
//        try {
//            return Month.valueOf(monthInput).getValue();
//        } catch (Exception ignored) { }
//
//        switch (monthInput) {
//            case "JAN": return Month.JANUARY.getValue();
//            case "FEB": return Month.FEBRUARY.getValue();
//            case "MAR": return Month.MARCH.getValue();
//            case "APR": return Month.APRIL.getValue();
//            case "MAY": return Month.MAY.getValue();
//            case "JUN": return Month.JUNE.getValue();
//            case "JUL": return Month.JULY.getValue();
//            case "AUG": return Month.AUGUST.getValue();
//            case "SEP": return Month.SEPTEMBER.getValue();
//            case "OCT": return Month.OCTOBER.getValue();
//            case "NOV": return Month.NOVEMBER.getValue();
//            case "DEC": return Month.DECEMBER.getValue();
//            default: throw new IllegalArgumentException("Invalid month input: " + monthInput);
//        }
//    }
//}
