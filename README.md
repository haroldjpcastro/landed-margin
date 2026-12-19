# LandedMargin — Multi-SKU Landed Cost & Cross-Border Duty Splitter

A 100% client-side, deterministic landed cost allocation engine and cross-border trade compliance diagnostic built by [Harold Castro](https://haroldjpcastro.github.io/).

## Key Capabilities
- **Multi-Pass Deterministic Allocation**: Splits ocean/air freight and drayage by volume (CBM) or weight (kg), marine insurance and statutory entry fees by FOB value share, and compares true landed unit economics against naive unit averaging.
- **US FOB vs. EU/UK CIF Valuation**: Dynamically adjusts customs duty valuation bases and computes statutory US CBP Merchandise Processing Fee (MPF: 0.3464%, $31.67 min / $614.35 max) and Harbor Maintenance Fee (HMF: 0.125% ocean).
- **2027 CBP Foreign IOR Diagnostic**: Flags DDP shipments with non-US Importers of Record exposed to CBP 91 FR 69977 (effective January 5, 2027).
- **Zero-Trust Browser Execution**: Runs entirely in local browser memory with inline manifest editing, flexible CSV column mapping (PapaParse), Chart.js margin/waterfall visualizations, and one-click CSV/PDF audit exports (jsPDF).

## Links & Documentation
- **Live App:** https://haroldjpcastro.github.io/landed-margin/
- **Canonical Guide & 3-SKU Example:** https://haroldjpcastro.github.io/tools/landed-margin/
- **Portfolio:** https://haroldjpcastro.github.io/

## Limitations & Trade Disclaimer
- US CBP MPF/HMF rates, minimums/maximums, and Foreign IOR diagnostic flags are **illustrative defaults** and may differ from current fiscal-year schedules. Always verify current values against [CBP fee guidance](https://www.help.cbp.gov/s/article/Article-1128?language=en_US) or a licensed customs broker before filing entries.
- LandedMargin is a cost-allocation planning utility, not customs clearance, tariff classification, or legal compliance advice.