# Product Story — es-luz-2td

- **Target User**: Spanish residential households (Peninsula & Balearics, Tariff 2.0TD ≤ 15 kW) reviewing their 2026 electricity bill or optimizing dual contracted power (P1/P2) and time-of-use consumption.
- **Core Job**: Simulate an exact 30-day 2.0TD bill using official 2026 CNMC tolls, MITECO system charges, PVPC P1 margin, 5.11269632% IEE, smart meter rental, and 21% IVA, and immediately see annual savings from trimming P1 power or shifting 15% of Punta load to Valle.
- **Key Guardrails**: Pure deterministic `BigInt` Euro-cent math, explicit cross-field validation (`puntaPct + vallePct <= 100`), clean 0 kWh handling, default-deny Share privacy, 100% offline single-file HTML.
