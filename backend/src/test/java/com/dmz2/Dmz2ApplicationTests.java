package com.dmz2;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc(addFilters = false)
@ActiveProfiles("test")
class Dmz2ApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void contextLoadsAndCanAccessFlexis() throws Exception {
        // Al desactivar los filtros, no necesitamos @WithMockUser
        mockMvc.perform(get("/api/flexis"))
                .andExpect(status().isOk());
    }
}
