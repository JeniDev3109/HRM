package com.example.HRM.ServiceImpl;

import com.example.HRM.DTO.FullRegisterRequest;
import com.example.HRM.Entity.RegistrationRequest;
import com.example.HRM.Repository.RegistrationRequestRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RegistrationRequestService {

    private final RegistrationRequestRepository requestRepository;
    private final AuthService employeeService;
    private final ObjectMapper objectMapper = new ObjectMapper();

    // Save request to inbox
//    public RegistrationRequest createRequest(FullRegisterRequest req) throws IOException {
//        RegistrationRequest request = new RegistrationRequest();
//        request.setUsername(req.getUsername());
//        request.setPassword(req.getPassword());
//        request.setEmpId(req.getEmpId());
//        request.setName(req.getFirstName() + " " + req.getLastName());
//        request.setRole(req.getRole());
//        request.setOfficialMailId(req.getOfficialMailId());
//        request.setStatus("PENDING");
//
//        if (req.getProfileImage() != null && !req.getProfileImage().isEmpty()) {
//            request.setProfileImage(req.getProfileImage().getBytes());
//        }
//
//        request.setFullRequestJson(objectMapper.writeValueAsString(req));
//        return requestRepository.save(request);
//    }

    public RegistrationRequest createRequest(FullRegisterRequest req) throws IOException {
        RegistrationRequest request = new RegistrationRequest();
        request.setUsername(req.getUsername());
        request.setPassword(req.getPassword());
        request.setEmpId(req.getEmpId());
        request.setName(req.getFirstName() + " " + req.getLastName());
        request.setRole(req.getRole());
        request.setOfficialMailId(req.getOfficialMailId());
        request.setStatus("PENDING");

        // ✅ DO NOT save profileImage here
        // request.setProfileImage(...); // remove this

        // save full request as JSON (without MultipartFile, @JsonIgnore prevents errors)
        request.setFullRequestJson(objectMapper.writeValueAsString(req));

        return requestRepository.save(request);
    }

    // Get all pending requests
    public List<RegistrationRequest> getPendingRequests() {
        return requestRepository.findByStatus("PENDING");
    }

    // Approve request → move to real tables
    public String approveRequest(Long requestId) throws IOException {
        RegistrationRequest request = requestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        if (!"PENDING".equals(request.getStatus())) {
            return "Request already processed!";
        }

        FullRegisterRequest fullRequest = objectMapper.readValue(
                request.getFullRequestJson(),
                FullRegisterRequest.class
        );

        employeeService.registerNewUser(fullRequest);

        request.setStatus("APPROVED");
        requestRepository.save(request);

        return "User approved and saved!";
    }

    // Reject request
    public String rejectRequest(Long requestId) {
        RegistrationRequest request = requestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found"));

        request.setStatus("REJECTED");
        requestRepository.save(request);

        return "User request rejected!";
    }
}
