package com.example.HRM.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.*;

@Entity
@Table(name = "EmployeeExperience")
@Data
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class ExperienceDetails {
    @Id
    private String empId;
    private String overallExperience;
    private String previousCompanyName;
    private String previousOrgEmploymentDuration;
    private String previousOrgJoiningDate;
    private String previousOrgRelievingDate;
    private String previousOrgDesignation;

    public void setUser(User user) {
    }
}
