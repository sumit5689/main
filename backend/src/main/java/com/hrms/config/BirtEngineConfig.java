package com.hrms.config;

import org.eclipse.birt.core.exception.BirtException;
import org.eclipse.birt.core.framework.Platform;
import org.eclipse.birt.report.engine.api.EngineConfig;
import org.eclipse.birt.report.engine.api.IReportEngine;
import org.eclipse.birt.report.engine.api.IReportEngineFactory;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import jakarta.annotation.PreDestroy;

@Configuration
public class BirtEngineConfig {

    private IReportEngine engine = null;

    @Bean
    public IReportEngine birtEngine() throws BirtException {
        EngineConfig config = new EngineConfig();
        // Since we are bypassing OSGi web server issues, we start Platform in standalone mode
        Platform.startup(config);
        
        IReportEngineFactory factory = (IReportEngineFactory) Platform
                .createFactoryObject(IReportEngineFactory.EXTENSION_REPORT_ENGINE_FACTORY);
        
        engine = factory.createReportEngine(config);
        return engine;
    }

    @PreDestroy
    public void destroyEngine() {
        if (engine != null) {
            engine.destroy();
            Platform.shutdown();
        }
    }
}
