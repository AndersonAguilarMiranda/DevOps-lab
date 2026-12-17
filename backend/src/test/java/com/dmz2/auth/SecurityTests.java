package com.dmz2.auth;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class SecurityTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private JwtService jwtService;

    @Test
    void uploadCsvWithoutTokenIsUnauthorized() throws Exception {
        MockMultipartFile file = new MockMultipartFile(
                "file", "flexis.csv", "text/csv", "a,b\n1,2\n".getBytes());

        mockMvc.perform(multipart("/api/flexis/upload").file(file))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void uploadCsvWithAdminTokenIsAllowed() throws Exception {
        String token = jwtService.generarToken("admin@test.com", "ADMIN");
        MockMultipartFile file = new MockMultipartFile(
                "file", "flexis.csv", "text/csv", "a,b\n1,2\n".getBytes());

        mockMvc.perform(multipart("/api/flexis/upload")
                        .file(file)
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().is2xxSuccessful());
    }
}
