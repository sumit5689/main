package com.hrms.service;

import org.eclipse.birt.report.engine.api.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.util.Map;

@Service
public class ReportService {

    @Autowired
    private IReportEngine birtEngine;

    public byte[] generatePdfReport(String reportName, Map<String, Object> parameters) throws Exception {
        // Load the report design from resources
        ClassPathResource resource = new ClassPathResource("reports/" + reportName + ".rptdesign");
        
        if (!resource.exists()) {
            throw new RuntimeException("Report not found: " + reportName);
        }

        // Open the report design
        IReportRunnable report = birtEngine.openReportDesign(resource.getInputStream());

        // Create task to run and render the report
        IRunAndRenderTask task = birtEngine.createRunAndRenderTask(report);

        // Set parameters if any
        if (parameters != null) {
            task.setParameterValues(parameters);
        }

        // Set up the output to be a PDF byte array
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        PDFRenderOption options = new PDFRenderOption();
        options.setOutputFormat(HTMLRenderOption.OUTPUT_FORMAT_PDF);
        options.setOutputStream(out);
        task.setRenderOption(options);

        // Run the report
        task.run();
        task.close();

        return out.toByteArray();
    }
}
