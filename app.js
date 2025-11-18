// Translation dictionary
const translations = {
  en: {
    title: "LG Energy Solution",
    subtitle: "Scenario Analysis Dashboard 2024-2026",
    exec_title: "Executive Summary Dashboard",
    exec_subtitle: "Key metrics and current status overview",
    ontology_title: "Business Ontology & Risk Chain",
    ontology_subtitle: "Three-layer entity relationship and decision framework",
    tab_entities: "Business Entities",
    tab_risks: "Risk Impact Chain",
    tab_actions: "Decision Actions",
    history_title: "Historical Performance (2020-2024)",
    history_subtitle: "5-year trend analysis and key inflection points",
    revenue: "Revenue",
    operating_profit: "Operating Profit",
    operating_margin: "Operating Margin",
    ev_battery: "EV Battery",
    ess: "ESS (Energy Storage)",
    small_battery: "Small Battery",
    backlog: "Backlog",
    current_status: "Current Status 2024",
    forecast_2026: "Forecast 2026",
    business_segments: "Business Segments",
    key_assets: "Key Assets",
    major_customers: "Major Customers",
    risk_factors: "Risk Factors",
    strategic_initiatives: "Strategic Initiatives",
    decision_points: "Decision Points",
    geo_title: "Geopolitical Intelligence & Risk Assessment",
    geo_subtitle: "Real-time monitoring of global risks and supply chain exposure",
    warning_title: "Early Warning Indicators",
    warning_subtitle: "Critical signals requiring immediate attention",
    scenario_title: "Multi-Scenario Strategic Planning",
    scenario_subtitle: "Model alternative futures and prepare adaptive responses",
    operations_title: "Operational Decision Hub",
    operations_subtitle: "Dynamic action orchestration and real-time response",
    bias_title: "Decision Governance & Bias Mitigation",
    bias_subtitle: "Structured framework to ensure objective evaluation",
    tab_scenarios: "Scenarios",
    tab_comparison: "Comparison",
    tab_decisions: "Decision Options",
    comparison_title: "Scenario Impact Comparison",
    metric: "Metric",
    baseline: "Baseline",
    ev_slowdown: "EV Slowdown",
    ess_boom: "ESS Boom",
    geopolitical_shock: "Geopolitical Shock",
    active_disruptions: "Active Disruptions",
    action_recommendations: "Action Recommendations",
    action_now: "NOW (1-week actions)",
    action_now_desc: "Activate alternative shipping routes, increase safety stock for critical components",
    action_prepare: "PREPARE (30-day actions)",
    action_prepare_desc: "Initiate supplier diversification discussions, review compliance documentation",
    action_monitor: "MONITOR (Key triggers)",
    action_monitor_desc: "Tariff announcement index > 75, Supply chain stress index > 65",
    challenge_assumptions: "Challenge Assumptions",
    devils_advocate: "Devil's Advocate View",
    cross_functional: "Cross-functional Review",
    blind_spot: "Blind Spot Detection",
    supply_chain_exposure: "Supply Chain Exposure",
    key_concerns: "Key Concerns",
    probability: "Probability",
    timeline: "Timeline",
    months: "months",
    key_assumptions: "Key Assumptions",
    revenue_impact: "Revenue Impact",
    lead_time_increase: "Lead Time Increase",
    cost_inflation: "Cost Inflation",
    disruption_days: "Production Disruption",
    implementation_timeline: "Implementation Timeline",
    capital_requirement: "Capital Requirement",
    risk_reduction: "Risk Reduction",
    cost_of_inaction: "Cost of Inaction (Shock)",
    flexibility: "Flexibility Retained",
    current_value: "Current Value",
    threshold: "Threshold",
    low: "Low",
    medium: "Medium",
    high: "High",
    critical: "Critical",
    very_high: "Very High",
    ongoing: "Ongoing",
    alert: "Alert",
    region: "Region",
    impact: "Impact",
    affected_suppliers: "Affected Suppliers",
    triggered_actions: "Triggered Actions"
  },
  ko: {
    tab_assumptions: "가정 매트릭스",
    tab_devils: "반대 의견",
    tab_crossfunc: "교차 기능 검토",
    tab_blindspots: "맹점 탐지",
    tab_decisionlog: "의사결정 기록",
    assumption_matrix: "가정 투명성 대시보드",
    pessimistic: "비관적",
    base_case: "기본",
    optimistic: "낙관적",
    rationale: "근거",
    source: "출처",
    hidden_assumptions: "숨겨진 전제",
    historical_accuracy: "과거 정확도",
    sensitivity_analysis: "민감도 분석",
    challenge_this: "이 가정에 이의 제기",
    devils_advocate_view: "반대 의견 관점",
    consensus_score: "컨센서스 점수",
    department_review: "부서별 검토",
    confidence_score: "신뢰도 점수",
    concerns: "우려사항",
    recommendation: "권장사항",
    blind_spot_title: "자동 탐지된 맹점",
    severity: "심각도",
    mitigation: "완화 방안",
    decision_log_title: "가정 변경 기록",
    original_value: "초기값",
    proposed_value: "제안값",
    status_pending: "검토 중",
    status_approved: "승인됨",
    decision_maker: "의사결정자",
    title: "LG에너지솔루션",
    tab_assumptions: "Assumption Matrix",
    tab_devils: "Devil's Advocate",
    tab_crossfunc: "Cross-Functional Review",
    tab_blindspots: "Blind Spot Detection",
    tab_decisionlog: "Decision Log",
    assumption_matrix: "Assumption Transparency Dashboard",
    pessimistic: "Pessimistic",
    base_case: "Base Case",
    optimistic: "Optimistic",
    rationale: "Rationale",
    source: "Source",
    hidden_assumptions: "Hidden Assumptions",
    historical_accuracy: "Historical Accuracy",
    sensitivity_analysis: "Sensitivity Analysis",
    challenge_this: "Challenge This Assumption",
    devils_advocate_view: "Devil's Advocate View",
    consensus_score: "Consensus Score",
    department_review: "Department Review",
    confidence_score: "Confidence Score",
    concerns: "Concerns",
    recommendation: "Recommendation",
    blind_spot_title: "Automatically Flagged Blind Spots",
    severity: "Severity",
    mitigation: "Mitigation",
    decision_log_title: "Assumption Change Log",
    original_value: "Original Value",
    proposed_value: "Proposed Value",
    status_pending: "Pending",
    status_approved: "Approved",
    decision_maker: "Decision Maker",
    subtitle: "시나리오 분석 대시보드 2024-2026",
    exec_title: "경영진 요약 대시보드",
    exec_subtitle: "핵심 지표 및 현황 개요",
    ontology_title: "비즈니스 온톨로지 & 리스크 체인",
    ontology_subtitle: "3계층 엔티티 관계 및 의사결정 프레임워크",
    tab_entities: "비즈니스 엔티티",
    tab_risks: "리스크 영향 체인",
    tab_actions: "의사결정 액션",
    history_title: "역사적 실적 (2020-2024)",
    history_subtitle: "5개년 추세 분석 및 핵심 변곡점",
    revenue: "매출",
    operating_profit: "영업이익",
    operating_margin: "영업이익률",
    ev_battery: "전기차 배터리",
    ess: "ESS (에너지저장장치)",
    small_battery: "소형배터리",
    backlog: "백로그",
    current_status: "현재 상황 2024",
    forecast_2026: "2026 예측",
    business_segments: "사업 부문",
    key_assets: "핵심 자산",
    major_customers: "주요 고객",
    risk_factors: "리스크 요인",
    strategic_initiatives: "전략적 이니셔티브",
    decision_points: "의사결정 포인트",
    decision_option: "의사결정 옵션",
    department_confidence: "부서별 신뢰도",
    finance_dept: "재무",
    operations_dept: "운영",
    sales_dept: "영업",
    supply_chain_dept: "공급망",
    geo_title: "지경학 인텔리전스 및 위험 평가",
    geo_subtitle: "글로벌 리스크 및 공급망 노출도 실시간 모니터링",
    warning_title: "조기 경보 지표",
    warning_subtitle: "즉각적인 주의가 필요한 중요 신호",
    scenario_title: "다중 시나리오 전략 기획",
    scenario_subtitle: "대안적 미래 모델링 및 적응형 대응 준비",
    operations_title: "운영 의사결정 허브",
    operations_subtitle: "동적 행동 조율 및 실시간 대응",
    bias_title: "의사결정 거버넌스 및 편향 완화",
    bias_subtitle: "객관적 평가를 보장하는 구조화된 프레임워크",
    tab_scenarios: "시나리오",
    tab_comparison: "비교 분석",
    tab_decisions: "의사결정 옵션",
    comparison_title: "시나리오 영향 비교",
    metric: "지표",
    baseline: "기본 시나리오",
    ev_slowdown: "EV 부진 시나리오",
    ess_boom: "ESS 호황 시나리오",
    geopolitical_shock: "지경학적 충격",
    active_disruptions: "현재 발생 중인 혼란",
    action_recommendations: "행동 권장사항",
    action_now: "즉시 실행 (1주 이내)",
    action_now_desc: "대체 운송 경로 활성화, 핵심 부품 안전재고 증대",
    action_prepare: "준비 (30일 이내)",
    action_prepare_desc: "공급자 다각화 논의 시작, 규정 준수 문서 검토",
    action_monitor: "모니터링 (핵심 트리거)",
    action_monitor_desc: "관세 발표 지수 > 75, 공급망 스트레스 지수 > 65",
    challenge_assumptions: "가정 도전",
    devils_advocate: "반대 의견 검토",
    cross_functional: "교차 기능 검토",
    blind_spot: "맹점 탐지",
    supply_chain_exposure: "공급망 노출도",
    key_concerns: "주요 우려사항",
    probability: "발생 확률",
    timeline: "시간대",
    months: "개월",
    key_assumptions: "주요 가정",
    revenue_impact: "매출 영향",
    lead_time_increase: "리드타임 증가",
    cost_inflation: "비용 인플레이션",
    disruption_days: "생산 중단 일수",
    implementation_timeline: "실행 일정",
    capital_requirement: "자본 요구사항",
    risk_reduction: "위험 감소",
    cost_of_inaction: "비행동 비용 (충격)",
    flexibility: "유연성 유지",
    current_value: "현재 값",
    threshold: "임계값",
    low: "낮음",
    medium: "중간",
    high: "높음",
    critical: "심각",
    very_high: "매우 높음",
    ongoing: "진행중",
    alert: "경보",
    region: "지역",
    impact: "영향",
    affected_suppliers: "영향받는 공급자",
    triggered_actions: "실행된 조치"
  },
  zh: {
    title: "战略情景规划平台",
    geo_title: "地缘政治情报与风险评估",
    geo_subtitle: "全球风险和供应链暴露的实时监测",
    warning_title: "早期预警指标",
    warning_subtitle: "需要立即关注的关键信号",
    scenario_title: "多情景战略规划",
    scenario_subtitle: "模拟替代未来并准备适应性响应",
    operations_title: "运营决策中心",
    operations_subtitle: "动态行动协调和实时响应",
    bias_title: "决策治理与偏见缓解",
    bias_subtitle: "确保客观评估的结构化框架",
    tab_scenarios: "情景",
    tab_comparison: "比较分析",
    tab_decisions: "决策选项",
    comparison_title: "情景影响比较",
    metric: "指标",
    baseline: "基线情景",
    geopolitical_shock: "地缘政治冲击",
    regulatory_shift: "监管变化",
    systemic_crisis: "系统性危机",
    active_disruptions: "当前中断",
    action_recommendations: "行动建议",
    action_now: "立即行动（1周内）",
    action_now_desc: "启动替代航运路线，增加关键组件的安全库存",
    action_prepare: "准备（30天内）",
    action_prepare_desc: "启动供应商多元化讨论，审查合规文档",
    action_monitor: "监控（关键触发器）",
    action_monitor_desc: "关税公告指数 > 75，供应链压力指数 > 65",
    challenge_assumptions: "挑战假设",
    devils_advocate: "反对者观点",
    cross_functional: "跨职能审查",
    blind_spot: "盲点检测",
    supply_chain_exposure: "供应链暴露",
    key_concerns: "主要关注点",
    probability: "概率",
    timeline: "时间表",
    months: "个月",
    key_assumptions: "关键假设",
    revenue_impact: "收入影响",
    lead_time_increase: "交货期增加",
    cost_inflation: "成本通胀",
    disruption_days: "生产中断天数",
    implementation_timeline: "实施时间表",
    capital_requirement: "资本要求",
    risk_reduction: "风险降低",
    cost_of_inaction: "不作为成本（冲击）",
    flexibility: "保持灵活性",
    current_value: "当前值",
    threshold: "阈值",
    low: "低",
    medium: "中",
    high: "高",
    critical: "严重",
    very_high: "很高",
    ongoing: "进行中",
    alert: "警报",
    region: "地区",
    impact: "影响",
    affected_suppliers: "受影响供应商",
    triggered_actions: "触发的行动"
  },
  ja: {
    title: "戦略的シナリオ計画プラットフォーム",
    geo_title: "地政学インテリジェンスとリスク評価",
    geo_subtitle: "グローバルリスクとサプライチェーン露出のリアルタイム監視",
    warning_title: "早期警告指標",
    warning_subtitle: "即座の注意が必要な重要なシグナル",
    scenario_title: "マルチシナリオ戦略計画",
    scenario_subtitle: "代替的な未来をモデル化し、適応的な対応を準備",
    operations_title: "運用意思決定ハブ",
    operations_subtitle: "動的アクションオーケストレーションとリアルタイム対応",
    bias_title: "意思決定ガバナンスとバイアス軽減",
    bias_subtitle: "客観的評価を確保する構造化フレームワーク",
    tab_scenarios: "シナリオ",
    tab_comparison: "比較分析",
    tab_decisions: "意思決定オプション",
    comparison_title: "シナリオ影響比較",
    metric: "指標",
    baseline: "ベースラインシナリオ",
    geopolitical_shock: "地政学的ショック",
    regulatory_shift: "規制の変化",
    systemic_crisis: "システミック危機",
    active_disruptions: "現在の混乱",
    action_recommendations: "アクション推奨事項",
    action_now: "今すぐ（1週間以内）",
    action_now_desc: "代替輸送ルートを有効化、重要コンポーネントの安全在庫を増加",
    action_prepare: "準備（30日以内）",
    action_prepare_desc: "サプライヤー多様化の議論を開始、コンプライアンス文書のレビュー",
    action_monitor: "監視（主要トリガー）",
    action_monitor_desc: "関税発表指数 > 75、サプライチェーンストレス指数 > 65",
    challenge_assumptions: "前提に挑戦",
    devils_advocate: "反対意見",
    cross_functional: "機能横断レビュー",
    blind_spot: "盲点検出",
    supply_chain_exposure: "サプライチェーン露出",
    key_concerns: "主な懸念事項",
    probability: "確率",
    timeline: "タイムライン",
    months: "ヶ月",
    key_assumptions: "主な前提",
    revenue_impact: "収益への影響",
    lead_time_increase: "リードタイム増加",
    cost_inflation: "コストインフレ",
    disruption_days: "生産中断日数",
    implementation_timeline: "実装タイムライン",
    capital_requirement: "資本要件",
    risk_reduction: "リスク削減",
    cost_of_inaction: "不作為のコスト（ショック）",
    flexibility: "柔軟性の維持",
    current_value: "現在値",
    threshold: "閾値",
    low: "低",
    medium: "中",
    high: "高",
    critical: "重大",
    very_high: "非常に高い",
    ongoing: "進行中",
    alert: "警告",
    region: "地域",
    impact: "影響",
    affected_suppliers: "影響を受けるサプライヤー",
    triggered_actions: "トリガーされたアクション"
  },
  es: {
    title: "Plataforma de Planificación de Escenarios Estratégicos",
    geo_title: "Inteligencia Geopolítica y Evaluación de Riesgos",
    geo_subtitle: "Monitoreo en tiempo real de riesgos globales y exposición de la cadena de suministro",
    warning_title: "Indicadores de Alerta Temprana",
    warning_subtitle: "Señales críticas que requieren atención inmediata",
    scenario_title: "Planificación Estratégica Multi-Escenario",
    scenario_subtitle: "Modelar futuros alternativos y preparar respuestas adaptativas",
    operations_title: "Centro de Decisiones Operativas",
    operations_subtitle: "Orquestación dinámica de acciones y respuesta en tiempo real",
    bias_title: "Gobernanza de Decisiones y Mitigación de Sesgos",
    bias_subtitle: "Marco estructurado para garantizar una evaluación objetiva",
    tab_scenarios: "Escenarios",
    tab_comparison: "Comparación",
    tab_decisions: "Opciones de Decisión",
    comparison_title: "Comparación de Impacto de Escenarios",
    metric: "Métrica",
    baseline: "Escenario Base",
    geopolitical_shock: "Choque Geopolítico",
    regulatory_shift: "Cambio Regulatorio",
    systemic_crisis: "Crisis Sistémica",
    active_disruptions: "Disrupciones Activas",
    action_recommendations: "Recomendaciones de Acción",
    action_now: "AHORA (acciones de 1 semana)",
    action_now_desc: "Activar rutas de envío alternativas, aumentar el stock de seguridad para componentes críticos",
    action_prepare: "PREPARAR (acciones de 30 días)",
    action_prepare_desc: "Iniciar discusiones sobre diversificación de proveedores, revisar documentación de cumplimiento",
    action_monitor: "MONITOREAR (disparadores clave)",
    action_monitor_desc: "Índice de anuncios arancelarios > 75, Índice de estrés de la cadena de suministro > 65",
    challenge_assumptions: "Desafiar Supuestos",
    devils_advocate: "Vista del Abogado del Diablo",
    cross_functional: "Revisión Multifuncional",
    blind_spot: "Detección de Puntos Ciegos",
    supply_chain_exposure: "Exposición de Cadena de Suministro",
    key_concerns: "Preocupaciones Clave",
    probability: "Probabilidad",
    timeline: "Cronograma",
    months: "meses",
    key_assumptions: "Supuestos Clave",
    revenue_impact: "Impacto en Ingresos",
    lead_time_increase: "Aumento del Tiempo de Entrega",
    cost_inflation: "Inflación de Costos",
    disruption_days: "Días de Interrupción de Producción",
    implementation_timeline: "Cronograma de Implementación",
    capital_requirement: "Requisito de Capital",
    risk_reduction: "Reducción de Riesgo",
    cost_of_inaction: "Costo de la Inacción (Choque)",
    flexibility: "Flexibilidad Retenida",
    current_value: "Valor Actual",
    threshold: "Umbral",
    low: "Bajo",
    medium: "Medio",
    high: "Alto",
    critical: "Crítico",
    very_high: "Muy Alto",
    ongoing: "En Curso",
    alert: "Alerta",
    region: "Región",
    impact: "Impacto",
    affected_suppliers: "Proveedores Afectados",
    triggered_actions: "Acciones Activadas"
  },
  fr: {
    title: "Plateforme de Planification de Scénarios Stratégiques",
    geo_title: "Intelligence Géopolitique et Évaluation des Risques",
    geo_subtitle: "Surveillance en temps réel des risques mondiaux et de l'exposition de la chaîne d'approvisionnement",
    warning_title: "Indicateurs d'Alerte Précoce",
    warning_subtitle: "Signaux critiques nécessitant une attention immédiate",
    scenario_title: "Planification Stratégique Multi-Scénarios",
    scenario_subtitle: "Modéliser des avenirs alternatifs et préparer des réponses adaptatives",
    operations_title: "Centre de Décisions Opérationnelles",
    operations_subtitle: "Orchestration dynamique des actions et réponse en temps réel",
    bias_title: "Gouvernance des Décisions et Atténuation des Biais",
    bias_subtitle: "Cadre structuré pour garantir une évaluation objective",
    tab_scenarios: "Scénarios",
    tab_comparison: "Comparaison",
    tab_decisions: "Options de Décision",
    comparison_title: "Comparaison de l'Impact des Scénarios",
    metric: "Métrique",
    baseline: "Scénario de Base",
    geopolitical_shock: "Choc Géopolitique",
    regulatory_shift: "Changement Réglementaire",
    systemic_crisis: "Crise Systémique",
    active_disruptions: "Perturbations Actives",
    action_recommendations: "Recommandations d'Action",
    action_now: "MAINTENANT (actions d'1 semaine)",
    action_now_desc: "Activer des routes d'expédition alternatives, augmenter le stock de sécurité pour les composants critiques",
    action_prepare: "PRÉPARER (actions de 30 jours)",
    action_prepare_desc: "Entamer des discussions sur la diversification des fournisseurs, examiner la documentation de conformité",
    action_monitor: "SURVEILLER (déclencheurs clés)",
    action_monitor_desc: "Indice d'annonce tarifaire > 75, Indice de stress de la chaîne d'approvisionnement > 65",
    challenge_assumptions: "Contester les Hypothèses",
    devils_advocate: "Point de Vue de l'Avocat du Diable",
    cross_functional: "Examen Transversal",
    blind_spot: "Détection des angles morts",
    supply_chain_exposure: "Exposition de la Chaîne d'Approvisionnement",
    key_concerns: "Préoccupations Clés",
    probability: "Probabilité",
    timeline: "Chronologie",
    months: "mois",
    key_assumptions: "Hypothèses Clés",
    revenue_impact: "Impact sur les Revenus",
    lead_time_increase: "Augmentation du Délai",
    cost_inflation: "Inflation des Coûts",
    disruption_days: "Jours d'Interruption de Production",
    implementation_timeline: "Calendrier de Mise en Œuvre",
    capital_requirement: "Exigence de Capital",
    risk_reduction: "Réduction du Risque",
    cost_of_inaction: "Coût de l'Inaction (Choc)",
    flexibility: "Flexibilité Conservée",
    current_value: "Valeur Actuelle",
    threshold: "Seuil",
    low: "Faible",
    medium: "Moyen",
    high: "Élevé",
    critical: "Critique",
    very_high: "Très Élevé",
    ongoing: "En Cours",
    alert: "Alerte",
    region: "Région",
    impact: "Impact",
    affected_suppliers: "Fournisseurs Affectés",
    triggered_actions: "Actions Déclenchées"
  }
};

// LG Energy Solution Data (Fixed and Enhanced)
const lgesData = {
  executive: {
    company_name: { en: "LG Energy Solution", ko: "LG에너지솔루션" },
    reporting_period: "2024-2026",
    revenue_2024: 25619.6,
    operating_profit_2024: 575.4,
    operating_margin_2024: 2.2,
    ev_revenue_pct: 65,
    ess_revenue_pct: 25,
    small_battery_pct: 10
  },
  scenarios: {
    baseline: {
      name: { en: "Baseline", ko: "기본 시나리오" },
      probability: 40,
      revenue_2026: 29400,
      revenue_growth: 14.7,
      operating_profit: 2081,
      operating_margin: 7.1,
      capacity_util: 85,
      key_drivers: {
        en: ["EV growth +5%", "ESS growth +25%", "Material cost -3%"],
        ko: ["EV 성장 +5%", "ESS 성장 +25%", "원자재 비용 -3%"]
      }
    },
    ev_slowdown: {
      name: { en: "EV Slowdown", ko: "EV 부진 시나리오" },
      probability: 30,
      revenue_2026: 22900,
      revenue_growth: -10.7,
      operating_profit: -248,
      operating_margin: -1.1,
      capacity_util: 65,
      key_drivers: {
        en: ["EV decline -15%", "ESS growth +30%", "Price pressure -10%"],
        ko: ["EV 하락 -15%", "ESS 성장 +30%", "가격 압박 -10%"]
      }
    },
    ess_boom: {
      name: { en: "ESS Boom", ko: "ESS 호황 시나리오" },
      probability: 20,
      revenue_2026: 31400,
      revenue_growth: 22.4,
      operating_profit: 2030,
      operating_margin: 6.5,
      capacity_util: 95,
      key_drivers: {
        en: ["EV decline -5%", "ESS growth +50%", "Price pressure -2%"],
        ko: ["EV 하락 -5%", "ESS 성장 +50%", "가격 압박 -2%"]
      }
    },
    geopolitical_shock: {
      name: { en: "Geopolitical Shock", ko: "지경학적 충격" },
      probability: 10,
      revenue_2026: 15700,
      revenue_growth: -38.5,
      operating_profit: -2621,
      operating_margin: -16.6,
      capacity_util: 50,
      key_drivers: {
        en: ["EV decline -25%", "ESS growth +10%", "Material cost +20%"],
        ko: ["EV 하락 -25%", "ESS 성장 +10%", "원자재 비용 +20%"]
      }
    }
  },
  historical: {
    years: [2020, 2021, 2022, 2023, 2024],
    revenues: [30, 3426, 10582, 33746, 25620],
    operating_profits: [-300, -500, -677, 2163, 575],
    events: {
      en: [
        "2020: Early stage",
        "2021: Spin-off from LG Chem",
        "2022: Market downturn, high capex",
        "2023: Strong recovery, JV expansion",
        "2024: Market normalization, EV slowdown"
      ],
      ko: [
        "2020: 초기 단계",
        "2021: LG화학 분사",
        "2022: 시장 하락, 높은 설비투자",
        "2023: 강력한 회복, 합작법인 확대",
        "2024: 시장 정상화, EV 둔화"
      ]
    }
  },
  entities: {
    segments: [
      { name: { en: "EV Battery", ko: "전기차 배터리" }, revenue_pct: 65, backlog: "300 GWh" },
      { name: { en: "ESS", ko: "에너지저장장치" }, revenue_pct: 25, backlog: "120 GWh" },
      { name: { en: "Small Battery", ko: "소형배터리" }, revenue_pct: 10, backlog: "Stable" }
    ],
    plants: [
      { name: "Ocheong", country: { en: "Korea", ko: "한국" }, status: { en: "Operating", ko: "가동중" } },
      { name: "Michigan", country: { en: "USA", ko: "미국" }, status: { en: "Ramp-up", ko: "램프업" } },
      { name: "Nanjing", country: { en: "China", ko: "중국" }, status: { en: "Operating", ko: "가동중" } },
      { name: "Poland", country: { en: "Poland", ko: "폴란드" }, status: { en: "Expansion", ko: "확장" } }
    ],
    customers: {
      en: ["GM", "Hyundai-Kia", "Ford", "Tesla", "Big Tech Companies", "Utility Companies"],
      ko: ["GM", "현대-기아", "포드", "테슬라", "빅테크 기업", "유틸리티 기업"]
    }
  },
  risks: [
    { 
      id: "ev_slowdown", 
      name: { en: "EV Market Slowdown", ko: "EV 시장 둔화" }, 
      severity: "high", 
      impact: "-15% to -25%",
      current_status: { en: "2024: -17.1% YoY", ko: "2024년: -17.1% YoY" },
      impact_chain: { 
        en: "EV demand↓ → EV revenue↓ → Utilization↓ → Fixed cost burden↑ → Operating profit collapse",
        ko: "EV 수요↓ → EV 매출↓ → 가동률↓ → 고정비 부담↑ → 영업이익 급락"
      },
      sensitivity: { en: "EV demand -1% → Operating profit -2.5%", ko: "EV 수요 1%↓ 시 영업이익 2.5%↓" },
      timeline: { en: "Immediate", ko: "즉시" }
    },
    { 
      id: "geo_risk", 
      name: { en: "Geopolitical Uncertainty", ko: "지경학적 불확실성" }, 
      severity: "high", 
      impact: "Tariffs, supply disruption",
      current_status: { en: "US-China trade tensions, tariffs, regulatory changes", ko: "미중 무역 긴장, 관세, 규제 변화" },
      impact_chain: { 
        en: "Tariffs↑ → Cost↑ → Supply chain constraints → Market access limitations",
        ko: "관세↑ → 원가↑ → 공급망 제약 → 시장 접근성 제한"
      },
      sensitivity: { en: "Tariff +10% → COGS +2-3%", ko: "관세 10%↑ 시 COGS 2-3% 상승" },
      timeline: { en: "Mid-term", ko: "중기" }
    },
    { 
      id: "ira_subsidy", 
      name: { en: "IRA Subsidy Policy Changes", ko: "IRA 보조금 정책 변화" }, 
      severity: "high", 
      impact: "50% subsidy reduction",
      current_status: { en: "Trump admin 2025 'Made in America' strengthening", ko: "Trump 행정부 2025년 'Made in America' 강화" },
      impact_chain: { 
        en: "Policy change → NA battery parts excluded → NA revenue opportunity loss",
        ko: "정책 변경 → NA 배터리 부품 제외 → NA 매출 기회 상실"
      },
      sensitivity: { en: "Policy termination → NA operating profit loss 125B KRW", ko: "정책 중단 시 NA 영업이익 1,250억원 손실" },
      timeline: { en: "2025 Q1-Q2", ko: "2025년 1월~3월" }
    },
    { 
      id: "material_cost", 
      name: { en: "Material Price Volatility", ko: "원재료 가격 변동성" }, 
      severity: "high", 
      impact: "+/- 5-20% cost",
      current_status: { en: "Lithium, nickel, cobalt price instability", ko: "리튬, 니켈, 코발트 가격 불안정" },
      impact_chain: { 
        en: "Supply shortage → Price increase → Margin compression → Competitiveness weakens",
        ko: "공급 부족 → 가격 상승 → 마진 압축 → 경쟁력 약화"
      },
      sensitivity: { en: "Lithium price +10% → COGS +1.5-2%", ko: "리튬 가격 10%↑ 시 COGS 1.5-2% 상승" },
      timeline: { en: "Ongoing", ko: "지속" }
    },
    { 
      id: "capacity_util", 
      name: { en: "Capacity Utilization Pressure", ko: "가동률 압박" }, 
      severity: "high", 
      impact: "65-50% utilization",
      current_status: { en: "2024 est. 70%, target 85%", ko: "2024년 추정 70%, 목표 85%" },
      impact_chain: { 
        en: "Utilization↓ → Fixed cost burden↑ → Unit cost↑ → Margin↓",
        ko: "가동률↓ → 고정비 부담↑ → 단위 원가↑ → 마진↓"
      },
      sensitivity: { en: "Utilization -10% → Margin -2-3%p", ko: "가동률 10%↓ 시 마진 2-3%p 악화" },
      timeline: { en: "Mid-term", ko: "중기" }
    },
    { 
      id: "competition", 
      name: { en: "Competitive Pressure", ko: "경쟁 심화" }, 
      severity: "high", 
      impact: "-10% to -20% pricing",
      current_status: { en: "CATL, BYD technology advancement, price gap narrowing", ko: "CATL, BYD 기술 진보, 가격 격차 축소" },
      impact_chain: { 
        en: "Tech advancement → Price gap narrows (30% → 20%) → Premium advantage loss",
        ko: "기술 진보 → 가격 격차 축소 (30% → 20%) → 프리미엄 우위 상실"
      },
      sensitivity: { en: "Competitive price -10% → Customer defection risk", ko: "경쟁 가격 10%↓ 시 고객 이탈 위험" },
      timeline: { en: "Ongoing", ko: "지속" }
    }
  ],
  decisions: [
    {
      id: "resource_allocation",
      name: { en: "Resource Allocation", ko: "자원 배분" },
      desc: { en: "Capex allocation between EV and ESS", ko: "EV와 ESS 간 설비투자 배분" },
      decision_point: { 
        en: "How to allocate $5B capex between EV (declining) and ESS (growing) segments",
        ko: "50억 달러 설비투자를 EV(감소) 및 ESS(성장) 부문 간 배분 방법"
      },
      triggers: [
        { en: "EV demand < -10% YoY", ko: "EV 수요 < -10% YoY" },
        { en: "ESS backlog > 150 GWh", ko: "ESS 백로그 > 150 GWh" },
        { en: "Utilization rate < 70%", ko: "가동률 < 70%" }
      ],
      actions: [
        { en: "Shift 20% capex from EV to ESS lines", ko: "EV에서 ESS 라인으로 Capex 20% 이동" },
        { en: "Convert 46-series line to ESS production", ko: "46시리즈 라인을 ESS 생산으로 전환" },
        { en: "Delay Michigan plant ramp-up by 6 months", ko: "미시간 공장 램프업 6개월 지연" }
      ],
      constraints: [
        { en: "OEM contract commitments", ko: "OEM 계약 약속" },
        { en: "Line conversion takes 3-6 months", ko: "라인 전환 3-6개월 소요" },
        { en: "Sunk cost in EV capacity", ko: "EV 설비에 대한 매몫비용" }
      ]
    },
    {
      id: "pricing_strategy",
      name: { en: "Pricing Strategy", ko: "가격 전략" },
      desc: { en: "Balance pricing power vs market share", ko: "가격 결정력 vs 시장 점유율 균형" },
      decision_point: { 
        en: "Should we maintain premium pricing (-5%) or compete aggressively (-15%) against Chinese rivals?",
        ko: "프리미엄 가격 유지(-5%) vs 중국 경쟁사 대비 공격적 경쟁(-15%)?"
      },
      triggers: [
        { en: "CATL price reduction > 10%", ko: "CATL 가격 인하 > 10%" },
        { en: "Market share loss > 3%p", ko: "시장 점유율 손실 > 3%p" },
        { en: "Customer switching threats", ko: "고객 전환 위협" }
      ],
      actions: [
        { en: "Maintain premium: -5% price, focus on quality", ko: "프리미엄 유지: -5% 가격, 품질 집중" },
        { en: "Aggressive: -15% price, volume-driven", ko: "공격적: -15% 가격, 물량 중심" },
        { en: "Hybrid: -10% for new customers, maintain existing", ko: "하이브리드: 신규 -10%, 기존 유지" }
      ],
      constraints: [
        { en: "Current margin already low (2.2%)", ko: "현재 마진 이미 낮음 (2.2%)" },
        { en: "Price cuts hard to reverse", ko: "가격 인하 후 복구 어려움" },
        { en: "OEM contracts have price floors", ko: "OEM 계약에 가격 하한 존재" }
      ]
    },
    {
      id: "capacity_management",
      name: { en: "Capacity Management", ko: "생산능력 관리" },
      desc: { en: "Factory utilization and line conversion", ko: "공장 가동률 및 라인 전환" },
      decision_point: { 
        en: "How to manage 70% utilization: reduce shifts, convert lines, or maintain idle capacity?",
        ko: "70% 가동률 관리 방법: 교대 축소, 라인 전환, 또는 유휴 설비 유지?"
      },
      triggers: [
        { en: "Utilization < 70% for 2+ quarters", ko: "가동률 < 70% 2분기 이상" },
        { en: "Inventory days > 60", ko: "재고 일수 > 60" },
        { en: "Fixed cost per unit > 15% increase", ko: "단위당 고정비 > 15% 증가" }
      ],
      actions: [
        { en: "Reduce night shifts: save $200M/year", ko: "야간 교대 축소: 연간 2억 달러 절감" },
        { en: "Temporary shutdown: save $500M, lose flexibility", ko: "일시 가동 중단: 5억 달러 절감, 유연성 상실" },
        { en: "Convert to ESS: 6-month lead time, $300M cost", ko: "ESS 전환: 6개월 리드타임, 3억 달러 비용" }
      ],
      constraints: [
        { en: "Union agreements limit workforce reduction", ko: "노조 협약으로 인력 감축 제한" },
        { en: "Restart costs high if demand recovers", ko: "수요 회복 시 재가동 비용 높음" },
        { en: "Customer confidence affected by shutdowns", ko: "가동 중단으로 고객 신뢰 영향" }
      ]
    },
    {
      id: "risk_mitigation",
      name: { en: "Risk Mitigation", ko: "리스크 완화" },
      desc: { en: "Hedging and diversification", ko: "헤지 및 다각화" },
      decision_point: { 
        en: "Which risks to hedge now vs monitor: IRA policy, material costs, customer credit?",
        ko: "지금 헤지 vs 모니터링: IRA 정책, 원재료 비용, 고객 신용?"
      },
      triggers: [
        { en: "IRA policy review announcement", ko: "IRA 정책 검토 발표" },
        { en: "Lithium price volatility > 20%", ko: "리튬 가격 변동성 > 20%" },
        { en: "Major customer credit downgrade", ko: "주요 고객 신용등급 하향" }
      ],
      actions: [
        { en: "Diversify supply: 3+ lithium sources (cost: $50M)", ko: "공급 다각화: 3개 이상 리튬 공급원 (비용: 5천만 달러)" },
        { en: "Hedge materials: 6-month forward contracts", ko: "원재료 헤지: 6개월 선도 계약" },
        { en: "Credit insurance: $30M premium for top 10 customers", ko: "신용보험: 상위 10개 고객 3천만 달러 보험료" },
        { en: "Policy monitoring: Monthly DC meetings", ko: "정책 모니터링: 월간 DC 미팅" }
      ],
      constraints: [
        { en: "Hedging costs reduce already thin margins", ko: "헤지 비용이 이미 얘박한 마진 감소" },
        { en: "Forward contracts lock in prices (good or bad)", ko: "선도계약은 가격 고정 (긍정/부정)" },
        { en: "Policy risk difficult to hedge directly", ko: "정책 리스크는 직접 헤지 어려움" }
      ]
    }
  ],
  early_warnings: [
    { name: { en: "EV Demand Trend", ko: "EV 수요 추세" }, value: "-17.1% YoY", threshold: "-15%", status: "alert" },
    { name: { en: "ESS Backlog", ko: "ESS 백로그" }, value: "120 GWh", threshold: "150 GWh", status: "watch" },
    { name: { en: "Capacity Utilization", ko: "가동률" }, value: "70% Est", threshold: "85%+", status: "watch" },
    { name: { en: "Material Cost", ko: "원재료 비용" }, value: "Stabilizing", threshold: "+10% MoM", status: "stable" },
    { name: { en: "IRA Subsidy", ko: "IRA 보조금" }, value: "Active", threshold: "Policy change", status: "monitor" }
  ],
  strategic_initiatives: [
    { name: { en: "Lithium Metal Battery", ko: "리튬메탈전지 개발" }, timeline: "2026-2027", capex: "$500M" },
    { name: { en: "LFP Expansion", ko: "LFP 제품 확대" }, timeline: "2025-2027", capex: "$800M" },
    { name: { en: "JV Expansion", ko: "합작법인 확대" }, timeline: "Ongoing", capex: "$3,000M" },
    { name: { en: "Battery Recycling", ko: "배터리 리싸이클" }, timeline: "Building", capex: "$400M" }
  ]
};

// Legacy data structure for compatibility
const data = {
  regions: [
    {
      id: "north_america",
      name: { en: "North America", ko: "북미", zh: "北美", ja: "北米", es: "América del Norte", fr: "Amérique du Nord" },
      risk: "medium",
      exposure: 35,
      concerns: {
        en: ["Trade policy uncertainty", "Regulatory changes"],
        ko: ["무역 정책 불확실성", "규제 변경"],
        zh: ["贸易政策不确定性", "监管变化"],
        ja: ["貿易政策の不確実性", "規制の変更"],
        es: ["Incertidumbre en política comercial", "Cambios regulatorios"],
        fr: ["Incertitude de la politique commerciale", "Changements réglementaires"]
      }
    },
    {
      id: "europe",
      name: { en: "Europe", ko: "유럽", zh: "欧洲", ja: "ヨーロッパ", es: "Europa", fr: "Europe" },
      risk: "high",
      exposure: 28,
      concerns: {
        en: ["Geopolitical tensions", "Supply chain fragmentation"],
        ko: ["지정학적 긴장", "공급망 단편화"],
        zh: ["地缘政治紧张局势", "供应链碎片化"],
        ja: ["地政学的緊張", "サプライチェーンの分断"],
        es: ["Tensiones geopolíticas", "Fragmentación de la cadena de suministro"],
        fr: ["Tensions géopolitiques", "Fragmentation de la chaîne d'approvisionnement"]
      }
    },
    {
      id: "asia_pacific",
      name: { en: "Asia Pacific", ko: "아시아태평양", zh: "亚太地区", ja: "アジア太平洋", es: "Asia Pacífico", fr: "Asie-Pacifique" },
      risk: "critical",
      exposure: 32,
      concerns: {
        en: ["China-US competition", "Semiconductor controls", "Supply chain concentration"],
        ko: ["미중 경쟁", "반도체 통제", "공급망 집중도"],
        zh: ["中美竞争", "半导体管制", "供应链集中"],
        ja: ["米中競争", "半導体管理", "サプライチェーン集中"],
        es: ["Competencia China-EE.UU.", "Controles de semiconductores", "Concentración de la cadena de suministro"],
        fr: ["Concurrence Chine-États-Unis", "Contrôles des semi-conducteurs", "Concentration de la chaîne d'approvisionnement"]
      }
    },
    {
      id: "middle_east",
      name: { en: "Middle East", ko: "중동", zh: "中东", ja: "中東", es: "Medio Oriente", fr: "Moyen-Orient" },
      risk: "high",
      exposure: 15,
      concerns: {
        en: ["Political instability", "Shipping disruption"],
        ko: ["정치적 불안정", "운송 혼란"],
        zh: ["政治不稳定", "航运中断"],
        ja: ["政治的不安定", "輸送の混乱"],
        es: ["Inestabilidad política", "Interrupción del transporte"],
        fr: ["Instabilité politique", "Perturbation du transport"]
      }
    },
    {
      id: "emerging_markets",
      name: { en: "Emerging Markets", ko: "신흥시장", zh: "新兴市场", ja: "新興市場", es: "Mercados Emergentes", fr: "Marchés Émergents" },
      risk: "medium",
      exposure: 12,
      concerns: {
        en: ["Currency volatility", "Regulatory uncertainty"],
        ko: ["통화 변동성", "규제 불확실성"],
        zh: ["货币波动", "监管不确定性"],
        ja: ["通貨の変動", "規制の不確実性"],
        es: ["Volatilidad de divisas", "Incertidumbre regulatoria"],
        fr: ["Volatilité des devises", "Incertitude réglementaire"]
      }
    }
  ],
  indicators: [
    { name: { en: "Tariff Announcement Index", ko: "관세 발표 지수", zh: "关税公告指数", ja: "関税発表指数", es: "Índice de Anuncios Arancelarios", fr: "Indice d'Annonce Tarifaire" }, value: 72, threshold: 70, status: "critical" },
    { name: { en: "Supply Chain Stress Index", ko: "공급망 스트레스 지수", zh: "供应链压力指数", ja: "サプライチェーンストレス指数", es: "Índice de Estrés de la Cadena de Suministro", fr: "Indice de Stress de la Chaîne d'Approvisionnement" }, value: 64, threshold: 60, status: "high" },
    { name: { en: "Currency Volatility Index", ko: "통화 변동성 지수", zh: "货币波动指数", ja: "通貨変動指数", es: "Índice de Volatilidad de Divisas", fr: "Indice de Volatilité des Devises" }, value: 48, threshold: 55, status: "medium" },
    { name: { en: "Geopolitical Risk Index", ko: "지경학적 위험 지수", zh: "地缘政治风险指数", ja: "地政学的リスク指数", es: "Índice de Riesgo Geopolítico", fr: "Indice de Risque Géopolitique" }, value: 58, threshold: 50, status: "high" }
  ],
  scenarios: [
    {
      id: "baseline",
      name: { en: "Baseline Scenario", ko: "기본 시나리오", zh: "基线情景", ja: "ベースラインシナリオ", es: "Escenario Base", fr: "Scénario de Base" },
      description: { en: "Continuation of current trajectory with manageable disruptions", ko: "현재 추세의 지속, 관리 가능한 수준의 혼란", zh: "当前轨迹的延续，可管理的中断", ja: "現在の軌道の継続、管理可能な混乱", es: "Continuación de la trayectoria actual con interrupciones manejables", fr: "Continuation de la trajectoire actuelle avec des perturbations gérables" },
      probability: 40,
      timeline: 12,
      assumptions: {
        en: ["Current trade policies remain stable", "Supply chain recovers gradually"],
        ko: ["현재 무역 정책 유지", "공급망 점진적 회복"],
        zh: ["当前贸易政策保持稳定", "供应链逐步恢复"],
        ja: ["現在の貿易政策が安定", "サプライチェーンが徐々に回復"],
        es: ["Las políticas comerciales actuales se mantienen estables", "La cadena de suministro se recupera gradualmente"],
        fr: ["Les politiques commerciales actuelles restent stables", "La chaîne d'approvisionnement se rétablit progressivement"]
      },
      impacts: { revenue: -5, leadTime: 10, cost: 8, disruption: 0 }
    },
    {
      id: "geopolitical_shock",
      name: { en: "Geopolitical Shock Scenario", ko: "지경학적 충격 시나리오", zh: "地缘政治冲击情景", ja: "地政学的ショックシナリオ", es: "Escenario de Choque Geopolítico", fr: "Scénario de Choc Géopolitique" },
      description: { en: "Major trade war escalation with supply chain rupture", ko: "무역전쟁 확대로 인한 공급망 단절", zh: "重大贸易战升级导致供应链断裂", ja: "貿易戦争の大幅な拡大によるサプライチェーン断裂", es: "Escalada importante de la guerra comercial con ruptura de la cadena de suministro", fr: "Escalade majeure de la guerre commerciale avec rupture de la chaîne d'approvisionnement" },
      probability: 30,
      timeline: 6,
      assumptions: {
        en: ["Tariffs increase by 25-40% on critical components", "Supplier concentration becomes critical risk"],
        ko: ["핵심 부품 관세 25-40% 인상", "공급자 집중도 심화"],
        zh: ["关键组件关税增加25-40%", "供应商集中成为关键风险"],
        ja: ["重要部品の関税が25-40%上昇", "サプライヤー集中が重大なリスクに"],
        es: ["Los aranceles aumentan un 25-40% en componentes críticos", "La concentración de proveedores se convierte en riesgo crítico"],
        fr: ["Les tarifs augmentent de 25 à 40 % sur les composants critiques", "La concentration des fournisseurs devient un risque critique"]
      },
      impacts: { revenue: -18, leadTime: 60, cost: 22, disruption: 45 }
    },
    {
      id: "regulatory_shift",
      name: { en: "Regulatory Shift Scenario", ko: "규제 변화 시나리오", zh: "监管变化情景", ja: "規制変化シナリオ", es: "Escenario de Cambio Regulatorio", fr: "Scénario de Changement Réglementaire" },
      description: { en: "New compliance requirements reshape market access", ko: "새로운 규제 요구사항으로 시장 진입 변화", zh: "新的合规要求重塑市场准入", ja: "新しいコンプライアンス要件が市場アクセスを再構築", es: "Nuevos requisitos de cumplimiento remodelan el acceso al mercado", fr: "De nouvelles exigences de conformité remodèlent l'accès au marché" },
      probability: 20,
      timeline: 9,
      assumptions: {
        en: ["ESG and localization requirements tighten", "New certification processes required"],
        ko: ["ESG 및 현지화 요구사항 강화", "새로운 인증 프로세스 도입"],
        zh: ["ESG和本地化要求收紧", "需要新的认证流程"],
        ja: ["ESGおよびローカライゼーション要件が厳格化", "新しい認証プロセスが必要"],
        es: ["Los requisitos de ESG y localización se endurecen", "Se requieren nuevos procesos de certificación"],
        fr: ["Les exigences ESG et de localisation se resserrent", "De nouveaux processus de certification sont requis"]
      },
      impacts: { revenue: -12, leadTime: 30, cost: 15, disruption: 20 }
    },
    {
      id: "systemic_crisis",
      name: { en: "Systemic Crisis Scenario", ko: "체계적 위기 시나리오", zh: "系统性危机情景", ja: "システミック危機シナリオ", es: "Escenario de Crisis Sistémica", fr: "Scénario de Crise Systémique" },
      description: { en: "Multiple cascading disruptions from pandemic and geopolitics", ko: "팬데믹 및 지경학적 복합 위기", zh: "来自疫情和地缘政治的多重级联中断", ja: "パンデミックと地政学からの複数の連鎖的な混乱", es: "Múltiples interrupciones en cascada de pandemia y geopolítica", fr: "Multiples perturbations en cascade de la pandémie et de la géopolitique" },
      probability: 10,
      timeline: 3,
      assumptions: {
        en: ["Simultaneous supply and demand shocks", "Financial markets experience volatility"],
        ko: ["동시 공급 및 수요 충격", "금융시장 변동성 가중"],
        zh: ["同时供需冲击", "金融市场波动"],
        ja: ["同時供給と需要ショック", "金融市場が変動性を経験"],
        es: ["Choques simultáneos de oferta y demanda", "Los mercados financieros experimentan volatilidad"],
        fr: ["Chocs simultanés d'offre et de demande", "Les marchés financiers connaissent de la volatilité"]
      },
      impacts: { revenue: -35, leadTime: 120, cost: 40, disruption: 90 }
    }
  ],
  decisions: [
    {
      id: "supplier_diversification",
      name: { en: "Supplier Diversification", ko: "공급자 다각화", zh: "供应商多元化", ja: "サプライヤー多様化", es: "Diversificación de Proveedores", fr: "Diversification des Fournisseurs" },
      timeline: 9,
      capital: 15,
      inactionCost: 85,
      riskReduction: 45,
      flexibility: "high"
    },
    {
      id: "inventory_buildup",
      name: { en: "Strategic Inventory Build-up", ko: "전략적 재고 증대", zh: "战略性库存增加", ja: "戦略的在庫構築", es: "Acumulación Estratégica de Inventario", fr: "Accumulation Stratégique des Stocks" },
      timeline: 2,
      capital: 28,
      inactionCost: 120,
      riskReduction: 55,
      flexibility: "medium"
    },
    {
      id: "nearshoring",
      name: { en: "Near-shoring/Re-shoring", ko: "근거리 공급원 지정/국내화", zh: "近岸外包/本地化", ja: "ニアショアリング/リショアリング", es: "Near-shoring/Re-shoring", fr: "Near-shoring/Re-localisation" },
      timeline: 18,
      capital: 85,
      inactionCost: 140,
      riskReduction: 75,
      flexibility: "high"
    },
    {
      id: "product_redesign",
      name: { en: "Product Redesign for Flexibility", ko: "제품 설계 유연성 개선", zh: "产品设计灵活性", ja: "柔軟性のための製品再設計", es: "Rediseño de Producto para Flexibilidad", fr: "Refonte du Produit pour la Flexibilité" },
      timeline: 12,
      capital: 40,
      inactionCost: 95,
      riskReduction: 50,
      flexibility: "very_high"
    },
    {
      id: "strategic_partnership",
      name: { en: "Strategic Partnership & Hedging", ko: "전략적 제휴 및 헤징", zh: "战略性伙伴关系和对冲", ja: "戦略的パートナーシップとヘッジング", es: "Asociación Estratégica y Cobertura", fr: "Partenariat Stratégique et Couverture" },
      timeline: 4,
      capital: 20,
      inactionCost: 100,
      riskReduction: 40,
      flexibility: "medium"
    }
  ],
  disruptions: [
    {
      type: { en: "Port Congestion", ko: "항만 혼잡", zh: "港口拥堵", ja: "港湾混雑", es: "Congestión Portuaria", fr: "Congestion Portuaire" },
      region: { en: "Asia Pacific", ko: "아시아태평양", zh: "亚太地区", ja: "アジア太平洋", es: "Asia Pacífico", fr: "Asie-Pacifique" },
      impact: 8,
      suppliers: 23,
      status: "ongoing",
      actions: { en: ["Reroute shipments", "Increase safety stock"], ko: ["운송 경로 변경", "안전재고 증대"], zh: ["改道运输", "增加安全库存"], ja: ["出荷ルート変更", "安全在庫増加"], es: ["Redirigir envíos", "Aumentar stock de seguridad"], fr: ["Réacheminer les expéditions", "Augmenter le stock de sécurité"] }
    },
    {
      type: { en: "Regulatory Change Notice", ko: "규제 변경 공지", zh: "监管变化通知", ja: "規制変更通知", es: "Aviso de Cambio Regulatorio", fr: "Avis de Changement Réglementaire" },
      region: { en: "Europe", ko: "유럽", zh: "欧洲", ja: "ヨーロッパ", es: "Europa", fr: "Europe" },
      impact: 5,
      suppliers: 4,
      status: "alert",
      actions: { en: ["Review compliance", "Assess market impact"], ko: ["규정 준수 검토", "시장 영향 평가"], zh: ["审查合规性", "评估市场影响"], ja: ["コンプライアンス確認", "市場影響評価"], es: ["Revisar cumplimiento", "Evaluar impacto en el mercado"], fr: ["Examiner la conformité", "Évaluer l'impact sur le marché"] }
    }
  ]
};

// State
let currentLang = 'ko';
let selectedScenarios = new Set(['baseline', 'ev_slowdown']);

// Initialize
function init() {
  setupLanguageSelector();
  translatePage();
  renderExecutiveSummary();
  renderOntologyTabs();
  renderIndicators();
  renderScenarios();
  renderScenarioProbabilityChart();
  renderHistoricalChart();
  renderDisruptions();
  setupTabs();
  renderBiasMitigation();
  setupBiasControls();
}

// Render Scenario Probability Chart
function renderScenarioProbabilityChart() {
  const container = document.getElementById('scenarioProbabilityChart');
  if (!container) return;
  
  const scenarios = Object.keys(lgesData.scenarios).map(key => ({
    id: key,
    ...lgesData.scenarios[key]
  }));
  
  const canvas = document.createElement('canvas');
  container.innerHTML = '';
  container.appendChild(canvas);
  
  const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5'];
  
  new Chart(canvas, {
    type: 'doughnut',
    data: {
      labels: scenarios.map(s => s.name[currentLang]),
      datasets: [{
        data: scenarios.map(s => s.probability),
        backgroundColor: colors,
        borderWidth: 2,
        borderColor: getComputedStyle(document.documentElement).getPropertyValue('--color-surface').trim()
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return context.label + ': ' + context.parsed + '%';
            }
          }
        }
      }
    }
  });
}

// Render Executive Summary
function renderExecutiveSummary() {
  const grid = document.getElementById('executiveGrid');
  const exec = lgesData.executive;
  
  grid.innerHTML = `
    <div class="card">
      <div class="metric-label">${translations[currentLang].revenue} 2024</div>
      <div class="metric-value">${(exec.revenue_2024 / 1000).toFixed(1)} 조원</div>
      <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-top: var(--space-8);">KRW Billion</div>
    </div>
    <div class="card">
      <div class="metric-label">${translations[currentLang].operating_profit} 2024</div>
      <div class="metric-value">${exec.operating_profit_2024.toFixed(1)} 십억원</div>
      <div style="font-size: var(--font-size-xs); color: var(--color-warning); margin-top: var(--space-8);">${exec.operating_margin_2024}% margin</div>
    </div>
    <div class="card">
      <div class="metric-label">${translations[currentLang].ev_battery}</div>
      <div class="metric-value">${exec.ev_revenue_pct}%</div>
      <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-top: var(--space-8);">300 GWh backlog</div>
    </div>
    <div class="card">
      <div class="metric-label">${translations[currentLang].ess}</div>
      <div class="metric-value">${exec.ess_revenue_pct}%</div>
      <div style="font-size: var(--font-size-xs); color: var(--color-success); margin-top: var(--space-8);">120 GWh backlog</div>
    </div>
  `;
}

// Render Ontology Tabs
function renderOntologyTabs() {
  renderEntities();
  renderRiskChain();
  renderDecisionActions();
  
  // Setup ontology tab switching
  document.querySelectorAll('#ontologyContent').forEach(container => {
    const parentSection = container.closest('.section');
    if (parentSection) {
      parentSection.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', () => {
          parentSection.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
          
          const tabName = tab.dataset.tab;
          container.querySelectorAll('.tab-content').forEach(content => {
            content.style.display = 'none';
          });
          
          if (tabName === 'entities') {
            document.getElementById('entitiesTab').style.display = 'block';
          } else if (tabName === 'risks') {
            document.getElementById('risksTab').style.display = 'block';
          } else if (tabName === 'actions') {
            document.getElementById('actionsTab').style.display = 'block';
          }
        });
      });
    }
  });
}

function renderEntities() {
  const grid = document.getElementById('entitiesGrid');
  
  const segmentsCard = `
    <div class="card">
      <h3 class="card-title">${translations[currentLang].business_segments}</h3>
      ${lgesData.entities.segments.map(seg => `
        <div class="metric">
          <div class="metric-label">${seg.name[currentLang]}</div>
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div class="metric-value" style="font-size: var(--font-size-xl);">${seg.revenue_pct}%</div>
            <div style="font-size: var(--font-size-sm); color: var(--color-text-secondary);">${seg.backlog}</div>
          </div>
          <div class="metric-bar">
            <div class="metric-bar-fill" style="width: ${seg.revenue_pct}%"></div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
  
  const plantsCard = `
    <div class="card">
      <h3 class="card-title">${translations[currentLang].key_assets}</h3>
      ${lgesData.entities.plants.map(plant => `
        <div style="padding: var(--space-12) 0; border-bottom: 1px solid var(--color-card-border-inner);">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <div>
              <div style="font-weight: var(--font-weight-semibold); color: var(--color-text);">${plant.name}</div>
              <div style="font-size: var(--font-size-sm); color: var(--color-text-secondary);">${plant.country[currentLang]}</div>
            </div>
            <span class="tag">${plant.status[currentLang]}</span>
          </div>
        </div>
      `).join('')}
    </div>
  `;
  
  const customersCard = `
    <div class="card">
      <h3 class="card-title">${translations[currentLang].major_customers}</h3>
      <div style="display: flex; flex-wrap: wrap; gap: var(--space-8); margin-top: var(--space-12);">
        ${lgesData.entities.customers[currentLang].map(customer => `<span class="tag">${customer}</span>`).join('')}
      </div>
    </div>
  `;
  
  grid.innerHTML = segmentsCard + plantsCard + customersCard;
}

function renderRiskChain() {
  const container = document.getElementById('riskChainGrid');
  
  container.innerHTML = `
    <div class="card">
      <h3 class="card-title">${translations[currentLang].risk_factors}</h3>
      <p style="color: var(--color-text-secondary); font-size: var(--font-size-sm); margin-bottom: var(--space-20);">
        ${currentLang === 'ko' ? '6개 주요 리스크와 영향 체인 분석' : '6 major risks and impact chain analysis'}
      </p>
      <div style="display: grid; gap: var(--space-16); margin-top: var(--space-16);">
        ${lgesData.risks.map(risk => `
          <div style="background-color: var(--color-bg-4); border-left: 4px solid var(--color-error); padding: var(--space-20); border-radius: var(--radius-lg);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-12);">
              <div style="font-weight: var(--font-weight-semibold); color: var(--color-text); font-size: var(--font-size-lg);">${risk.name[currentLang]}</div>
              <span class="risk-badge risk-${risk.severity}">${translations[currentLang][risk.severity]}</span>
            </div>
            
            <div style="background-color: var(--color-surface); padding: var(--space-12); border-radius: var(--radius-base); margin-bottom: var(--space-12);">
              <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-bottom: var(--space-4);">${currentLang === 'ko' ? '현재 상황' : 'Current Status'}</div>
              <div style="font-size: var(--font-size-sm); color: var(--color-text);">${risk.current_status[currentLang]}</div>
            </div>
            
            <div style="background-color: var(--color-surface); padding: var(--space-12); border-radius: var(--radius-base); margin-bottom: var(--space-12);">
              <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-bottom: var(--space-4);">${currentLang === 'ko' ? '영향 체인' : 'Impact Chain'}</div>
              <div style="font-size: var(--font-size-sm); color: var(--color-text); font-family: var(--font-family-mono);">${risk.impact_chain[currentLang]}</div>
            </div>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-12);">
              <div style="background-color: var(--color-surface); padding: var(--space-12); border-radius: var(--radius-base);">
                <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-bottom: var(--space-4);">${currentLang === 'ko' ? '민감도' : 'Sensitivity'}</div>
                <div style="font-size: var(--font-size-sm); color: var(--color-error); font-weight: var(--font-weight-semibold);">${risk.sensitivity[currentLang]}</div>
              </div>
              <div style="background-color: var(--color-surface); padding: var(--space-12); border-radius: var(--radius-base);">
                <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-bottom: var(--space-4);">${currentLang === 'ko' ? '타임라인' : 'Timeline'}</div>
                <div style="font-size: var(--font-size-sm); color: var(--color-text); font-weight: var(--font-weight-semibold);">${risk.timeline[currentLang]}</div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderDecisionActions() {
  const grid = document.getElementById('actionsGrid');
  
  const decisionsCard = `
    <div class="card">
      <h3 class="card-title">${translations[currentLang].decision_points}</h3>
      <p style="color: var(--color-text-secondary); font-size: var(--font-size-sm); margin-bottom: var(--space-20);">
        ${currentLang === 'ko' ? '4개 주요 의사결정 프레임워크와 실행 방안' : '4 major decision frameworks and execution plans'}
      </p>
      ${lgesData.decisions.map(decision => `
        <div style="background-color: var(--color-bg-1); border: 1px solid var(--color-card-border); border-radius: var(--radius-lg); padding: var(--space-20); margin-bottom: var(--space-16);">
          <div style="font-weight: var(--font-weight-bold); color: var(--color-text); font-size: var(--font-size-lg); margin-bottom: var(--space-8);">${decision.name[currentLang]}</div>
          <div style="font-size: var(--font-size-sm); color: var(--color-text-secondary); margin-bottom: var(--space-16);">${decision.desc[currentLang]}</div>
          
          <div style="background-color: var(--color-surface); padding: var(--space-12); border-radius: var(--radius-base); margin-bottom: var(--space-12);">
            <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-bottom: var(--space-4); font-weight: var(--font-weight-semibold);">${currentLang === 'ko' ? '의사결정 포인트' : 'Decision Point'}</div>
            <div style="font-size: var(--font-size-sm); color: var(--color-text);">${decision.decision_point[currentLang]}</div>
          </div>
          
          <div style="background-color: var(--color-surface); padding: var(--space-12); border-radius: var(--radius-base); margin-bottom: var(--space-12);">
            <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-bottom: var(--space-8); font-weight: var(--font-weight-semibold);">${currentLang === 'ko' ? '트리거 조건' : 'Triggers'}</div>
            <ul style="margin: 0; padding-left: var(--space-20); font-size: var(--font-size-sm); color: var(--color-text);">
              ${decision.triggers.map(trigger => `<li style="margin-bottom: var(--space-4);">${trigger[currentLang]}</li>`).join('')}
            </ul>
          </div>
          
          <div style="background-color: var(--color-bg-3); border-left: 3px solid var(--color-success); padding: var(--space-12); border-radius: var(--radius-base); margin-bottom: var(--space-12);">
            <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-bottom: var(--space-8); font-weight: var(--font-weight-semibold);">${currentLang === 'ko' ? '권장 조치' : 'Recommended Actions'}</div>
            <ul style="margin: 0; padding-left: var(--space-20); font-size: var(--font-size-sm); color: var(--color-text);">
              ${decision.actions.map(action => `<li style="margin-bottom: var(--space-4);">${action[currentLang]}</li>`).join('')}
            </ul>
          </div>
          
          <div style="background-color: var(--color-bg-4); border-left: 3px solid var(--color-warning); padding: var(--space-12); border-radius: var(--radius-base);">
            <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-bottom: var(--space-8); font-weight: var(--font-weight-semibold);">${currentLang === 'ko' ? '제약조건 및 트레이드오프' : 'Constraints & Trade-offs'}</div>
            <ul style="margin: 0; padding-left: var(--space-20); font-size: var(--font-size-sm); color: var(--color-text-secondary);">
              ${decision.constraints.map(constraint => `<li style="margin-bottom: var(--space-4);">${constraint[currentLang]}</li>`).join('')}
            </ul>
          </div>
        </div>
      `).join('')}
    </div>
  `;
  
  const initiativesCard = `
    <div class="card">
      <h3 class="card-title">${translations[currentLang].strategic_initiatives}</h3>
      ${lgesData.strategic_initiatives.map(init => `
        <div style="padding: var(--space-12) 0; border-bottom: 1px solid var(--color-card-border-inner);">
          <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: var(--space-4);">
            <div style="font-weight: var(--font-weight-semibold); color: var(--color-text);">${init.name[currentLang]}</div>
            <span class="tag">${init.capex}</span>
          </div>
          <div style="font-size: var(--font-size-sm); color: var(--color-text-secondary);">${init.timeline}</div>
        </div>
      `).join('')}
    </div>
  `;
  
  grid.innerHTML = decisionsCard + initiativesCard;
}

// Render Historical Chart
function renderHistoricalChart() {
  const ctx = document.getElementById('historicalChart');
  if (!ctx) return;
  
  const hist = lgesData.historical;
  
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: hist.years,
      datasets: [
        {
          label: currentLang === 'ko' ? '매출 (십억원)' : 'Revenue (KRW 100M)',
          data: hist.revenues,
          borderColor: '#1FB8CD',
          backgroundColor: 'rgba(31, 184, 205, 0.1)',
          yAxisID: 'y',
          tension: 0.3
        },
        {
          label: currentLang === 'ko' ? '영업이익 (십억원)' : 'Operating Profit (KRW 100M)',
          data: hist.operating_profits,
          borderColor: '#FFC185',
          backgroundColor: 'rgba(255, 193, 133, 0.1)',
          yAxisID: 'y1',
          tension: 0.3
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      interaction: {
        mode: 'index',
        intersect: false
      },
      plugins: {
        legend: {
          position: 'top',
          labels: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--color-text').trim()
          }
        },
        tooltip: {
          callbacks: {
            afterLabel: function(context) {
              const events = hist.events[currentLang];
              return events[context.dataIndex] || '';
            }
          }
        }
      },
      scales: {
        y: {
          type: 'linear',
          display: true,
          position: 'left',
          title: {
            display: true,
            text: currentLang === 'ko' ? '매출' : 'Revenue',
            color: getComputedStyle(document.documentElement).getPropertyValue('--color-text').trim()
          },
          ticks: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--color-text-secondary').trim()
          },
          grid: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--color-border').trim()
          }
        },
        y1: {
          type: 'linear',
          display: true,
          position: 'right',
          title: {
            display: true,
            text: currentLang === 'ko' ? '영업이익' : 'Operating Profit',
            color: getComputedStyle(document.documentElement).getPropertyValue('--color-text').trim()
          },
          ticks: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--color-text-secondary').trim()
          },
          grid: {
            drawOnChartArea: false
          }
        },
        x: {
          ticks: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--color-text-secondary').trim()
          },
          grid: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--color-border').trim()
          }
        }
      }
    }
  });
}

// Language Selector
function setupLanguageSelector() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentLang = btn.dataset.lang;
      translatePage();
      renderExecutiveSummary();
      renderOntologyTabs();
      renderIndicators();
      renderScenarios();
      renderScenarioProbabilityChart();
      renderHistoricalChart();
      renderDisruptions();
      const comparisonTab = document.getElementById('comparisonTab');
      if (comparisonTab && comparisonTab.style.display !== 'none') {
        renderComparisonTable();
        renderComparisonChart();
      }
    });
  });
}

// Translation
function translatePage() {
  document.querySelectorAll('[data-i18n]').forEach(elem => {
    const key = elem.dataset.i18n;
    if (translations[currentLang] && translations[currentLang][key]) {
      elem.textContent = translations[currentLang][key];
    }
  });
}

// Render Regions
function renderRegions() {
  const grid = document.getElementById('regionGrid');
  grid.innerHTML = data.regions.map(region => `
    <div class="card">
      <div class="card-header">
        <h3 class="card-title">${region.name[currentLang]}</h3>
        <span class="risk-badge risk-${region.risk}">${translations[currentLang][region.risk]}</span>
      </div>
      <div class="metric">
        <div class="metric-label">${translations[currentLang].supply_chain_exposure}</div>
        <div class="metric-value">${region.exposure}%</div>
        <div class="metric-bar">
          <div class="metric-bar-fill" style="width: ${region.exposure}%"></div>
        </div>
      </div>
      <div class="metric">
        <div class="metric-label">${translations[currentLang].key_concerns}</div>
        <div>
          ${region.concerns[currentLang].map(c => `<span class="tag">${c}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

// Render Indicators
function renderIndicators() {
  const grid = document.getElementById('indicatorGrid');
  grid.innerHTML = lgesData.early_warnings.map(indicator => `
    <div class="indicator-card">
      <div class="indicator-name">${indicator.name[currentLang]}</div>
      <div class="indicator-value" style="font-size: var(--font-size-xl);">${indicator.value}</div>
      <div style="display: flex; justify-content: space-between; margin-top: var(--space-12); font-size: var(--font-size-xs); color: var(--color-text-secondary);">
        <span>${translations[currentLang].current_value}</span>
        <span>${translations[currentLang].threshold}: ${indicator.threshold}</span>
      </div>
      <span class="risk-badge risk-${indicator.status}" style="margin-top: var(--space-12); display: inline-block;">${translations[currentLang][indicator.status]}</span>
    </div>
  `).join('');
}

function getRiskColor(status) {
  const colors = {
    low: 'var(--color-success)',
    medium: 'var(--color-warning)',
    high: 'var(--color-error)',
    critical: 'var(--color-error)'
  };
  return colors[status] || 'var(--color-primary)';
}

// Render Scenarios
function renderScenarios() {
  const grid = document.getElementById('scenarioGrid');
  const scenarios = Object.keys(lgesData.scenarios).map(key => ({
    id: key,
    ...lgesData.scenarios[key]
  }));
  
  grid.innerHTML = scenarios.map(scenario => `
    <div class="scenario-card ${selectedScenarios.has(scenario.id) ? 'selected' : ''}" data-scenario="${scenario.id}">
      <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: var(--space-12);">
        <h3 class="card-title">${scenario.name[currentLang]}</h3>
        <span class="risk-badge ${scenario.operating_profit < 0 ? 'risk-high' : 'risk-low'}">${scenario.probability}%</span>
      </div>
      
      <div class="impact-grid" style="margin-bottom: var(--space-16);">
        <div class="metric">
          <div class="metric-label">${translations[currentLang].revenue} 2026</div>
          <div class="metric-value" style="color: ${scenario.revenue_growth < 0 ? 'var(--color-error)' : 'var(--color-success)'}">${(scenario.revenue_2026 / 1000).toFixed(1)}조</div>
          <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-top: var(--space-4);">${scenario.revenue_growth > 0 ? '+' : ''}${scenario.revenue_growth.toFixed(1)}%</div>
        </div>
        <div class="metric">
          <div class="metric-label">${translations[currentLang].operating_profit}</div>
          <div class="metric-value" style="color: ${scenario.operating_profit < 0 ? 'var(--color-error)' : 'var(--color-success)'}">${scenario.operating_profit}십억</div>
          <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-top: var(--space-4);">${scenario.operating_margin}% margin</div>
        </div>
      </div>
      
      <div class="metric" style="margin-bottom: var(--space-16);">
        <div class="metric-label">Capacity Utilization</div>
        <div class="metric-value" style="font-size: var(--font-size-xl);">${scenario.capacity_util}%</div>
        <div class="metric-bar">
          <div class="metric-bar-fill" style="width: ${scenario.capacity_util}%; background-color: ${scenario.capacity_util < 70 ? 'var(--color-error)' : scenario.capacity_util < 85 ? 'var(--color-warning)' : 'var(--color-success)'}"></div>
        </div>
      </div>
      
      <div class="metric">
        <div class="metric-label">${translations[currentLang].key_assumptions}</div>
        <div style="display: flex; flex-wrap: wrap; gap: var(--space-8); margin-top: var(--space-8);">
          ${scenario.key_drivers[currentLang].map(driver => `<span class="tag">${driver}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
  
  // Add event listeners
  document.querySelectorAll('.scenario-card').forEach(card => {
    card.addEventListener('click', (e) => {
      const scenarioId = card.dataset.scenario;
      if (selectedScenarios.has(scenarioId)) {
        selectedScenarios.delete(scenarioId);
      } else {
        selectedScenarios.add(scenarioId);
      }
      renderScenarios();
      const comparisonTab = document.getElementById('comparisonTab');
      if (comparisonTab && comparisonTab.style.display !== 'none') {
        renderComparisonChart();
      }
    });
  });
}

// Render Decisions
function renderDecisions() {
  const container = document.getElementById('decisionOptions');
  
  // Department confidence data
  const deptData = {
    finance: { baseline: 85, ev_slowdown: 70, ess_boom: 60, geopolitical_shock: 50 },
    operations: { baseline: 80, ev_slowdown: 75, ess_boom: 70, geopolitical_shock: 40 },
    sales: { baseline: 75, ev_slowdown: 60, ess_boom: 80, geopolitical_shock: 30 },
    supply_chain: { baseline: 80, ev_slowdown: 65, ess_boom: 75, geopolitical_shock: 45 }
  };
  
  const scenarios = Object.keys(lgesData.scenarios);
  
  container.innerHTML = `
    <div class="card">
      <h3 class="card-title">${translations[currentLang].department_confidence}</h3>
      <p style="color: var(--color-text-secondary); font-size: var(--font-size-sm); margin-bottom: var(--space-20);">
        ${currentLang === 'ko' ? '각 부서별 시나리오에 대한 신뢰도 점수 (0-100%)' : 'Confidence scores by department for each scenario (0-100%)'}
      </p>
      <table class="comparison-table">
        <thead>
          <tr>
            <th>${translations[currentLang].department_confidence}</th>
            ${scenarios.map(s => `<th>${lgesData.scenarios[s].name[currentLang]}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${Object.keys(deptData).map(dept => `
            <tr>
              <td>${translations[currentLang][dept + '_dept']}</td>
              ${scenarios.map(s => {
                const conf = deptData[dept][s];
                const color = conf >= 75 ? 'var(--color-success)' : conf >= 60 ? 'var(--color-warning)' : 'var(--color-error)';
                return `<td style="color: ${color}; font-weight: var(--font-weight-semibold);">${conf}%</td>`;
              }).join('')}
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  ` + data.decisions.map(decision => `
    <div class="decision-option">
      <div class="decision-header">
        <h3 class="card-title">${decision.name[currentLang]}</h3>
        <span class="risk-badge risk-${decision.flexibility === 'very_high' ? 'low' : decision.flexibility === 'high' ? 'medium' : 'high'}">
          ${translations[currentLang].flexibility}: ${translations[currentLang][decision.flexibility]}
        </span>
      </div>
      <div class="decision-metrics">
        <div class="decision-metric">
          <div class="decision-metric-label">${translations[currentLang].implementation_timeline}</div>
          <div class="decision-metric-value">${decision.timeline}m</div>
        </div>
        <div class="decision-metric">
          <div class="decision-metric-label">${translations[currentLang].capital_requirement}</div>
          <div class="decision-metric-value">$${decision.capital}M</div>
        </div>
        <div class="decision-metric">
          <div class="decision-metric-label">${translations[currentLang].risk_reduction}</div>
          <div class="decision-metric-value">${decision.riskReduction}%</div>
        </div>
        <div class="decision-metric">
          <div class="decision-metric-label">${translations[currentLang].cost_of_inaction}</div>
          <div class="decision-metric-value" style="color: var(--color-error)">$${decision.inactionCost}M</div>
        </div>
      </div>
    </div>
  `).join('');
}

// Render Disruptions
function renderDisruptions() {
  const container = document.getElementById('disruptionsList');
  
  const activeIssues = [
    {
      type: { en: "EV Market Demand Decline", ko: "EV 시장 수요 감소" },
      severity: "high",
      impact: "-17.1% YoY",
      actions: {
        en: ["Accelerate ESS pivot", "Review capacity plans"],
        ko: ["ESS 전환 가속화", "생산능력 계획 검토"]
      }
    },
    {
      type: { en: "Capacity Utilization Below Target", ko: "가동률 목표 미달" },
      severity: "medium",
      impact: "70% (Target: 85%)",
      actions: {
        en: ["Optimize production mix", "Reduce fixed costs"],
        ko: ["생산 믹스 최적화", "고정비 감축"]
      }
    }
  ];
  
  container.innerHTML = activeIssues.map(issue => `
    <div class="alert-card">
      <div class="alert-header">
        <div class="alert-title">${issue.type[currentLang]}</div>
        <span class="risk-badge risk-${issue.severity}">${translations[currentLang][issue.severity]}</span>
      </div>
      <div style="margin: var(--space-12) 0;">
        <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary);">${translations[currentLang].impact}</div>
        <div style="font-weight: var(--font-weight-semibold); color: var(--color-text); margin-top: var(--space-4);">${issue.impact}</div>
      </div>
      <div>
        <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-bottom: var(--space-8);">${translations[currentLang].triggered_actions}:</div>
        <div style="display: flex; flex-wrap: wrap; gap: var(--space-8);">
          ${issue.actions[currentLang].map(action => `<span class="tag">${action}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

// Setup Tabs
function setupTabs() {
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      const tabName = tab.dataset.tab;
      document.querySelectorAll('.tab-content').forEach(content => {
        content.style.display = 'none';
      });
      
      if (tabName === 'scenarios') {
        document.getElementById('scenariosTab').style.display = 'block';
      } else if (tabName === 'comparison') {
        document.getElementById('comparisonTab').style.display = 'block';
        renderComparisonTable();
        renderComparisonChart();
      } else if (tabName === 'decisions') {
        document.getElementById('decisionsTab').style.display = 'block';
        renderDecisions();
      }
    });
  });
}

// Render Comparison Table
function renderComparisonTable() {
  const tbody = document.getElementById('comparisonBody');
  const scenarios = Object.keys(lgesData.scenarios).map(key => ({
    id: key,
    ...lgesData.scenarios[key]
  }));
  
  const metrics = [
    { key: 'revenue_2026', label: translations[currentLang].revenue + ' 2026', format: (v) => `${(v/1000).toFixed(1)} 조원` },
    { key: 'revenue_growth', label: 'Revenue Growth', format: (v) => `${v > 0 ? '+' : ''}${v.toFixed(1)}%` },
    { key: 'operating_profit', label: translations[currentLang].operating_profit, format: (v) => `${v} 십억원` },
    { key: 'operating_margin', label: translations[currentLang].operating_margin, format: (v) => `${v}%` },
    { key: 'capacity_util', label: 'Capacity Utilization', format: (v) => `${v}%` }
  ];
  
  tbody.innerHTML = metrics.map(metric => `
    <tr>
      <td>${metric.label}</td>
      ${scenarios.map(scenario => `
        <td style="color: ${scenario[metric.key] < 0 ? 'var(--color-error)' : 'var(--color-text)'}">
          ${metric.format(scenario[metric.key])}
        </td>
      `).join('')}
    </tr>
  `).join('');
}

// Render Comparison Chart
function renderComparisonChart() {
  const ctx = document.getElementById('comparisonChart');
  if (!ctx) return;
  
  // Destroy existing chart if it exists
  if (window.comparisonChartInstance) {
    window.comparisonChartInstance.destroy();
  }
  
  const scenarios = Object.keys(lgesData.scenarios).map(key => ({
    id: key,
    ...lgesData.scenarios[key]
  }));
  
  const chartData = {
    labels: scenarios.map(s => s.name[currentLang]),
    datasets: [
      {
        label: currentLang === 'ko' ? '매출 (조원)' : 'Revenue (Trillion KRW)',
        data: scenarios.map(s => s.revenue_2026 / 1000),
        backgroundColor: '#1FB8CD',
        yAxisID: 'y'
      },
      {
        label: currentLang === 'ko' ? '영업이익 (십억원)' : 'Operating Profit (100M KRW)',
        data: scenarios.map(s => s.operating_profit / 10),
        backgroundColor: '#FFC185',
        yAxisID: 'y1'
      }
    ]
  };
  
  window.comparisonChartInstance = new Chart(ctx, {
    type: 'bar',
    data: chartData,
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: 'top',
          labels: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--color-text').trim()
          }
        }
      },
      scales: {
        y: {
          type: 'linear',
          display: true,
          position: 'left',
          beginAtZero: true,
          title: {
            display: true,
            text: currentLang === 'ko' ? '매출 (조원)' : 'Revenue (Trillion KRW)',
            color: getComputedStyle(document.documentElement).getPropertyValue('--color-text').trim()
          },
          ticks: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--color-text-secondary').trim()
          },
          grid: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--color-border').trim()
          }
        },
        y1: {
          type: 'linear',
          display: true,
          position: 'right',
          title: {
            display: true,
            text: currentLang === 'ko' ? '영업이익 (x10십억)' : 'Operating Profit (x100M KRW)',
            color: getComputedStyle(document.documentElement).getPropertyValue('--color-text').trim()
          },
          ticks: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--color-text-secondary').trim()
          },
          grid: {
            drawOnChartArea: false
          }
        },
        x: {
          ticks: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--color-text-secondary').trim()
          },
          grid: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--color-border').trim()
          }
        }
      }
    }
  });
}

// Enhanced Bias Mitigation Data
const biasData = {
  assumptions: {
    baseline: [
      {
        id: 'ev_demand',
        name: { ko: 'EV 수요 성장', en: 'EV Demand Growth' },
        pessimistic: -25,
        base: 5,
        optimistic: 15,
        rationale: { ko: '고금리 vs 친환경 수요', en: 'High interest rates vs eco-friendly demand' },
        source: { ko: '공시자료, 시장 데이터', en: 'Disclosure, market data' },
        hidden: [
          { ko: '미국 IRA 보조금 정책 유지', en: 'US IRA subsidy policy maintained' },
          { ko: '배터리 성능 OEM 스펙 충족', en: 'Battery performance meets OEM specs' },
          { ko: '중국 경쟁사 가격 전쟁 없음', en: 'No Chinese competitor price wars' },
          { ko: '충전 인프라 확충 (전기차 증가 비례)', en: 'Charging infrastructure expands proportionally' }
        ],
        historical: {
          forecast_2024: 30,
          actual_2024: -17.1,
          error: -47.1,
          lesson: { ko: '2024년 가정에서 수요 낙관주의 편향 존재', en: 'Demand optimism bias exists in 2024 assumptions' }
        },
        sensitivity: {
          revenue_per_1pct: { ko: '±425억원', en: '±42.5B KRW' },
          profit_per_1pct: { ko: '±850억원', en: '±85B KRW' },
          risk_level: 'critical'
        }
      },
      {
        id: 'ess_demand',
        name: { ko: 'ESS 수요 성장', en: 'ESS Demand Growth' },
        pessimistic: 5,
        base: 25,
        optimistic: 50,
        rationale: { ko: 'AI/데이터센터 vs 신재생 포화', en: 'AI/Data centers vs renewable saturation' },
        source: { ko: '백로그, 수주 동향', en: 'Backlog, order trends' },
        hidden: [
          { ko: 'AI/데이터센터 투자 지속', en: 'Continued AI/data center investment' },
          { ko: '거래처 자금 충분', en: 'Customer funding sufficient' },
          { ko: '13GWh 계약 고객사 신용도 검증', en: '13GWh contract customer creditworthiness verified' }
        ],
        sensitivity: {
          revenue_per_1pct: { ko: '±180억원', en: '±18B KRW' },
          profit_per_1pct: { ko: '±320억원', en: '±32B KRW' },
          risk_level: 'high'
        }
      },
      {
        id: 'material_cost',
        name: { ko: '원재료 비용 추이', en: 'Material Cost Trend' },
        pessimistic: 20,
        base: -3,
        optimistic: -8,
        rationale: { ko: '공급망 단절 vs 기술 진보', en: 'Supply chain disruption vs technology advancement' },
        source: { ko: '원자재 가격 지표', en: 'Raw material price indices' },
        hidden: [
          { ko: '리튬 공급 안정화', en: 'Lithium supply stabilization' },
          { ko: '인도네시아 수출 제한 없음', en: 'No Indonesian export restrictions' },
          { ko: '공급 선도 계약 상대방 이행', en: 'Forward contract counterparty performs' }
        ],
        sensitivity: {
          revenue_per_1pct: { ko: '±0원 (원가 영향)', en: '±0 (cost impact)' },
          profit_per_1pct: { ko: '±256억원', en: '±25.6B KRW' },
          risk_level: 'high'
        }
      }
    ]
  },
  devils_advocate: {
    baseline: {
      title: { ko: '기본 시나리오에 대한 반대 의견', en: "Devil's Advocate: Baseline Scenario" },
      criticisms: [
        {
          point: { ko: '❌ 수요 가정이 너무 낙관적', en: '❌ Demand assumptions too optimistic' },
          details: [
            { ko: '2023년 +30% 예상했다가 실제 -17.1% 실패', en: '2023 forecast +30%, actual -17.1% - major miss' },
            { ko: 'EV는 "금년(2024) -17.1% YoY"인데 회복 시점 불명확', en: 'EV at -17.1% YoY in 2024, recovery timing unclear' },
            { ko: '고금리 지속 시 회복 기간 2년 이상 연장 가능', en: 'Sustained high rates could delay recovery 2+ years' }
          ]
        },
        {
          point: { ko: '❌ ESS 수주 잔고 120GWh의 실현 위험', en: '❌ ESS backlog 120GWh realization risk' },
          details: [
            { ko: '거래처 경영 어려움 → 계약 이행 연기 가능성', en: 'Customer financial difficulties → contract delays possible' },
            { ko: '13GWh 계약한 미국 주택용 ESS 기업 신용도 검증 필요', en: '13GWh US residential ESS customer credit needs verification' },
            { ko: '충당금(충당부채) 설정 필요', en: 'Provisions required' }
          ]
        },
        {
          point: { ko: '❌ 원재료 비용 -3% 감소 가정이 근거 부족', en: '❌ Material cost -3% reduction lacks evidence' },
          details: [
            { ko: '리튬 가격: 안정화되었으나 수요 급증 시 반등 가능', en: 'Lithium prices: stabilized but could spike on demand surge' },
            { ko: '니켈 가격: 인도네시아 수출 제한 정책 추가 위험', en: 'Nickel prices: Indonesian export restriction risk' }
          ]
        }
      ],
      conclusion: {
        ko: '실제 확률: 40% → 수정 제안: 25%. 위험 버퍼 필요: 매출 -2조원 시나리오 추가 모델링',
        en: 'Actual probability: 40% → Suggested: 25%. Risk buffer needed: model -2T KRW revenue scenario'
      }
    },
    ev_slowdown: {
      title: { ko: 'EV 부진 시나리오 검토', en: "Devil's Advocate: EV Slowdown" },
      criticisms: [
        {
          point: { ko: '✓ 이 시나리오가 더 현실적일 가능성', en: '✓ This scenario may be more realistic' },
          details: [
            { ko: '현재 -17.1% YoY → 추가 악화 가능성 높음', en: 'Current -17.1% YoY → further deterioration likely' },
            { ko: '현재 확률 30% → 수정 제안: 45%', en: 'Current probability 30% → suggested: 45%' }
          ]
        },
        {
          point: { ko: '✓ ESS +30% 가정이 과도 낙관적', en: '✓ ESS +30% assumption overly optimistic' },
          details: [
            { ko: '완성차 회사 손실 → 전기차 배터리 주문 감소', en: 'OEM losses → reduced EV battery orders' },
            { ko: '자금난 → 전사 지출 축소', en: 'Cash constraints → company-wide spending cuts' }
          ]
        }
      ]
    }
  },
  cross_functional: {
    baseline: {
      finance: {
        confidence: 85,
        concerns: [
          { ko: '마진 회복 근거 약함', en: 'Weak evidence for margin recovery' },
          { ko: '유동성 모니터 필요', en: 'Liquidity monitoring needed' },
          { ko: '채무 상환 일정 재검증', en: 'Debt repayment schedule needs review' }
        ],
        recommendation: { ko: '영업이익 1,000억원 하향 조정 제안', en: 'Suggest reducing operating profit by 100B KRW' },
        details: { ko: 'Baseline의 +5% 성장 가정은 2024년 -17% 실패에 비해 회복 근거 부족합니다. 최소 -5~0% 성장으로 조정하고, 각 시나리오마다 채무 상환 일정을 시뮬레이션해야 합니다.', en: 'Baseline +5% growth lacks recovery evidence vs 2024 -17% miss. Adjust to -5~0% growth minimum and simulate debt repayment schedules for each scenario.' }
      },
      operations: {
        confidence: 80,
        concerns: [
          { ko: '85% 가동률 달성 어려움 (기술적 제약)', en: '85% utilization difficult (technical constraints)' },
          { ko: '46시리즈 라인 병목', en: '46-series line bottleneck' },
          { ko: '미시간 공장 지연 리스크', en: 'Michigan plant delay risk' }
        ],
        recommendation: { ko: '최대 80% 가동률로 조정', en: 'Adjust to maximum 80% utilization' },
        details: { ko: 'Baseline의 85% 가동률은 현실적이지 않습니다. 현재 라인 간 병목 현상과 46시리즈 수율 이슈를 고려하면 75-80%가 합리적입니다.', en: 'Baseline 85% utilization unrealistic. Considering inter-line bottlenecks and 46-series yield issues, 75-80% is reasonable.' }
      },
      sales: {
        confidence: 75,
        concerns: [
          { ko: '고객 수요 약화 신호', en: 'Customer demand weakening signals' },
          { ko: '계약 이행률 100% 가정 낙관적', en: '100% contract execution rate optimistic' },
          { ko: '가격 유지 어려움', en: 'Price maintenance difficult' }
        ],
        recommendation: { ko: 'EV 수요 -5%로 보수적 조정', en: 'Conservative adjustment to EV demand -5%' },
        details: { ko: '현재 GM, 현대기아 등 주요 고객이 2025년 전동화 투자 감축을 명시했습니다. Baseline의 +5% 성장은 과도하며, EV Slowdown의 -15% 감소가 더 현실적입니다.', en: 'Key customers GM, Hyundai-Kia have stated 2025 electrification investment cuts. Baseline +5% growth excessive, EV Slowdown -15% more realistic.' }
      },
      supply_chain: {
        confidence: 80,
        concerns: [
          { ko: '원재료 -3% 감소 근거 약함', en: 'Weak basis for -3% material cost reduction' },
          { ko: '공급처 다각화 미흡', en: 'Insufficient supplier diversification' },
          { ko: '지연 리스크 2주 가정 낙관적', en: '2-week delay assumption optimistic' }
        ],
        recommendation: { ko: '원재료 0% 유지로 보수적 조정', en: 'Conservative adjustment to 0% material cost change' },
        details: { ko: '리튬 가격은 최근 안정화되었으나, 수요 급증 시 재상승 위험이 있습니다. Baseline의 -3% 가정은 현재 공급 과잉 상태를 반영하지만, 장기적으로는 부정확합니다.', en: 'Lithium prices recently stabilized but re-spike risk on demand surge. Baseline -3% reflects current oversupply but inaccurate long-term.' }
      }
    }
  },
  blind_spots: [
    {
      id: 'bs1',
      title: { ko: 'ESS 수주 잔고의 실현 위험', en: 'ESS Backlog Realization Risk' },
      severity: 'high',
      probability: 'medium',
      description: {
        ko: '13GWh를 약속한 미국 주택용 ESS 기업의 신용도 검증 미흡. 거래처 자금난 시 납기 연기 가능성. Baseline에서 ESS 매출 예측의 80%가 이 고객에 의존.',
        en: '13GWh US residential ESS customer creditworthiness inadequately verified. Payment delays possible if customer faces financial difficulties. 80% of Baseline ESS revenue forecast depends on this customer.'
      },
      mitigation: { ko: '고객신용도 월간 모니터링 + 결제 조건 강화', en: 'Monthly customer credit monitoring + strengthen payment terms' }
    },
    {
      id: 'bs2',
      title: { ko: 'IRA 보조금 정책 변화 타이밍 불확실', en: 'IRA Subsidy Policy Change Timing Uncertainty' },
      severity: 'high',
      probability: 'high',
      description: {
        ko: 'Trump 행정부 2025년 1월 출범 → "Made in America" 강화. 한국산 배터리 부품 제외 가능성 (2025년 2분기 정책 발표 예상). Baseline에서 NA 영업이익의 60% 이상이 보조금 수익에 의존.',
        en: 'Trump administration January 2025 inauguration → "Made in America" strengthening. Possible exclusion of Korean battery components (policy announcement expected Q2 2025). Over 60% of NA operating profit in Baseline depends on subsidy revenue.'
      },
      mitigation: { ko: '규제 담당자와 월간 대면, 최악의 경우 "IRA 50% → 0%" 시나리오 추가 준비', en: 'Monthly meetings with regulatory contacts, prepare for worst case "IRA 50% → 0%" scenario' }
    },
    {
      id: 'bs3',
      title: { ko: '경쟁사 기술 진보의 과소평가', en: 'Competitor Technology Progress Underestimated' },
      severity: 'medium',
      probability: 'high',
      description: {
        ko: '중국 CATL, BYD의 LFP 기술이 한국산과 가격 격차 축소 (2024년 gap 30% → 2025년 20%). 2025년 상반기 CATL이 고니켈 배터리 출시 예고. 프리미엄 제품 가격 우위 상실 가능성.',
        en: "Chinese CATL, BYD LFP technology narrowing price gap vs Korean (2024 gap 30% → 2025 20%). CATL announced high-nickel battery launch H1 2025. Premium product price advantage loss possible."
      },
      mitigation: { ko: '경쟁사 제품 개발 로드맵 분기별 모니터링', en: 'Quarterly monitoring of competitor product development roadmaps' }
    },
    {
      id: 'bs4',
      title: { ko: '기술 파괴 리스크 (전고체 배터리)', en: 'Technology Disruption Risk (Solid-State Batteries)' },
      severity: 'medium',
      probability: 'medium',
      description: {
        ko: '경쟁사(토요타, 삼성SDI)의 전고체 배터리 돌파로 현재 리튬이온 설비가 10년 감가상각 가정보다 빠르게 구식화될 수 있음. 좌초 자산 리스크가 모델링되지 않음.',
        en: 'Competitor (Toyota, Samsung SDI) solid-state battery breakthroughs may make current Li-ion capacity obsolete faster than 10-year depreciation assumes. Stranded asset risk not modeled.'
      },
      mitigation: { ko: '전고체 배터리 기술 개발 추적, 설비 유연성 확보', en: 'Track solid-state battery technology development, ensure facility flexibility' }
    }
  ],
  decision_log: [
    {
      timestamp: '2025-11-18',
      assumption_id: 'ev_demand',
      name: { ko: 'EV 수요 성장률', en: 'EV Demand Growth Rate' },
      original_value: '+5%',
      proposed_value: '-2%',
      rationale: { ko: '영업팀/공급팀 이의 반영, 역사적 과잉 낙관 편향', en: 'Sales/Supply team concerns, historical over-optimism bias' },
      status: 'pending',
      decision_maker: { ko: 'CEO 검토 중', en: 'CEO Review' },
      impact: { ko: '매출 -1.3조원, 영업이익 -950억원', en: 'Revenue -1.3T KRW, Operating Profit -95B KRW' }
    },
    {
      timestamp: '2025-11-18',
      assumption_id: 'ira_subsidy',
      name: { ko: 'IRA 보조금 수준', en: 'IRA Subsidy Level' },
      original_value: '50%',
      proposed_value: '35%',
      rationale: { ko: 'Trump 행정부 정책 불확실성', en: 'Trump administration policy uncertainty' },
      status: 'approved',
      decision_maker: { ko: 'CFO 승인', en: 'CFO Approved' },
      impact: { ko: 'NA 영업이익 -30% 저하', en: 'NA operating profit -30% decline' }
    },
    {
      timestamp: '2025-11-17',
      assumption_id: 'ess_backlog',
      name: { ko: 'ESS 백로그 현실화율', en: 'ESS Backlog Realization Rate' },
      original_value: '100%',
      proposed_value: '80%',
      rationale: { ko: '주요 고객 신용도 미검증', en: 'Major customer creditworthiness unverified' },
      status: 'approved',
      decision_maker: { ko: 'COO 승인', en: 'COO Approved' },
      impact: { ko: 'ESS 매출 -2,400억원', en: 'ESS revenue -240B KRW' }
    }
  ]
};

// Render Bias Mitigation Tabs
function renderBiasMitigation() {
  renderAssumptionsMatrix();
  renderDevilsAdvocate();
  renderCrossFunctionalReview();
  renderBlindSpots();
  renderDecisionLog();
  
  // Setup bias tab switching
  document.querySelectorAll('#biasTabContent').forEach(container => {
    const parentSection = container.closest('.section');
    if (parentSection) {
      parentSection.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', () => {
          parentSection.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
          
          const tabName = tab.dataset.tab;
          container.querySelectorAll('.tab-content').forEach(content => {
            content.style.display = 'none';
          });
          
          if (tabName === 'assumptions') {
            document.getElementById('assumptionsTab').style.display = 'block';
          } else if (tabName === 'devils') {
            document.getElementById('devilsTab').style.display = 'block';
          } else if (tabName === 'crossfunc') {
            document.getElementById('crossfuncTab').style.display = 'block';
          } else if (tabName === 'blindspots') {
            document.getElementById('blindspotsTab').style.display = 'block';
          } else if (tabName === 'decisionlog') {
            document.getElementById('decisionlogTab').style.display = 'block';
          }
        });
      });
    }
  });
}

function renderAssumptionsMatrix() {
  const container = document.getElementById('assumptionsContent');
  const assumptions = biasData.assumptions.baseline;
  
  container.innerHTML = `
    <div class="card">
      <h3 class="card-title">${translations[currentLang].assumption_matrix}</h3>
      <p style="color: var(--color-text-secondary); font-size: var(--font-size-sm); margin-bottom: var(--space-20);">
        ${currentLang === 'ko' ? '각 가정을 3가지 차원(비관적/기본/낙관적)으로 분석하고 숨겨진 전제를 드러냅니다' : 'Analyze each assumption across three dimensions (pessimistic/base/optimistic) and reveal hidden assumptions'}
      </p>
      
      ${assumptions.map(assumption => `
        <div style="background-color: var(--color-bg-1); border: 1px solid var(--color-card-border); border-radius: var(--radius-lg); padding: var(--space-20); margin-bottom: var(--space-20);">
          <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: var(--space-16);">
            <h4 style="margin: 0; color: var(--color-text);">${assumption.name[currentLang]}</h4>
            <span class="risk-badge risk-${assumption.sensitivity.risk_level}">${translations[currentLang][assumption.sensitivity.risk_level]}</span>
          </div>
          
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-16); margin-bottom: var(--space-16);">
            <div>
              <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-bottom: var(--space-4);">${translations[currentLang].pessimistic}</div>
              <div style="font-size: var(--font-size-xl); font-weight: var(--font-weight-bold); color: var(--color-error);">${assumption.pessimistic}%</div>
            </div>
            <div>
              <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-bottom: var(--space-4);">${translations[currentLang].base_case}</div>
              <div style="font-size: var(--font-size-xl); font-weight: var(--font-weight-bold); color: var(--color-text);">${assumption.base}%</div>
            </div>
            <div>
              <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-bottom: var(--space-4);">${translations[currentLang].optimistic}</div>
              <div style="font-size: var(--font-size-xl); font-weight: var(--font-weight-bold); color: var(--color-success);">${assumption.optimistic}%</div>
            </div>
          </div>
          
          <div style="margin-bottom: var(--space-16);">
            <div style="font-size: var(--font-size-sm); color: var(--color-text-secondary); margin-bottom: var(--space-4);">${translations[currentLang].rationale}: ${assumption.rationale[currentLang]}</div>
            <div style="font-size: var(--font-size-sm); color: var(--color-text-secondary);">${translations[currentLang].source}: ${assumption.source[currentLang]}</div>
          </div>
          
          <div style="background-color: var(--color-surface); border-left: 3px solid var(--color-warning); padding: var(--space-12); border-radius: var(--radius-base); margin-bottom: var(--space-16);">
            <div style="font-weight: var(--font-weight-semibold); color: var(--color-text); margin-bottom: var(--space-8);">${translations[currentLang].hidden_assumptions}</div>
            <ul style="margin: 0; padding-left: var(--space-20); font-size: var(--font-size-sm); color: var(--color-text-secondary);">
              ${assumption.hidden.map(h => `<li style="margin-bottom: var(--space-4);">${h[currentLang]}</li>`).join('')}
            </ul>
          </div>
          
          ${assumption.historical ? `
            <div style="background-color: var(--color-bg-4); border-left: 3px solid var(--color-error); padding: var(--space-12); border-radius: var(--radius-base); margin-bottom: var(--space-16);">
              <div style="font-weight: var(--font-weight-semibold); color: var(--color-text); margin-bottom: var(--space-8);">${translations[currentLang].historical_accuracy}</div>
              <div style="font-size: var(--font-size-sm); color: var(--color-text-secondary);">
                ${currentLang === 'ko' ? '2024년 가정' : '2024 Forecast'}: ${assumption.historical.forecast_2024}%<br>
                ${currentLang === 'ko' ? '실제 결과' : 'Actual Result'}: ${assumption.historical.actual_2024}%<br>
                ${currentLang === 'ko' ? '오차' : 'Error'}: <span style="color: var(--color-error); font-weight: var(--font-weight-bold);">${assumption.historical.error}%</span><br>
                <strong>${currentLang === 'ko' ? '교훈' : 'Lesson'}:</strong> ${assumption.historical.lesson[currentLang]}
              </div>
            </div>
          ` : ''}
          
          <div style="background-color: var(--color-surface); border-left: 3px solid var(--color-primary); padding: var(--space-12); border-radius: var(--radius-base); margin-bottom: var(--space-16);">
            <div style="font-weight: var(--font-weight-semibold); color: var(--color-text); margin-bottom: var(--space-8);">${translations[currentLang].sensitivity_analysis}</div>
            <div style="font-size: var(--font-size-sm); color: var(--color-text-secondary);">
              ${currentLang === 'ko' ? '1%포인트 변화 시' : 'Per 1% point change'}:<br>
              ${translations[currentLang].revenue}: ${assumption.sensitivity.revenue_per_1pct[currentLang]}<br>
              ${translations[currentLang].operating_profit}: ${assumption.sensitivity.profit_per_1pct[currentLang]}
            </div>
          </div>
          
          <button class="btn btn-secondary btn-small">${translations[currentLang].challenge_this}</button>
        </div>
      `).join('')}
    </div>
  `;
}

function renderDevilsAdvocate() {
  const container = document.getElementById('devilsContent');
  const baseline = biasData.devils_advocate.baseline;
  const evSlowdown = biasData.devils_advocate.ev_slowdown;
  
  container.innerHTML = `
    <div class="card">
      <h3 class="card-title">${baseline.title[currentLang]}</h3>
      <div style="background-color: var(--color-bg-4); border: 2px solid var(--color-error); border-radius: var(--radius-lg); padding: var(--space-20); margin-top: var(--space-16);">
        <div style="font-size: var(--font-size-lg); font-weight: var(--font-weight-semibold); margin-bottom: var(--space-16); color: var(--color-text);">
          😈 ${translations[currentLang].devils_advocate_view}
        </div>
        
        ${baseline.criticisms.map(criticism => `
          <div style="margin-bottom: var(--space-20);">
            <div style="font-weight: var(--font-weight-semibold); color: var(--color-text); margin-bottom: var(--space-8);">${criticism.point[currentLang]}</div>
            <ul style="margin: 0; padding-left: var(--space-20); font-size: var(--font-size-sm); color: var(--color-text-secondary);">
              ${criticism.details.map(detail => `<li style="margin-bottom: var(--space-4);">${detail[currentLang]}</li>`).join('')}
            </ul>
          </div>
        `).join('')}
        
        <div style="background-color: var(--color-surface); border-radius: var(--radius-base); padding: var(--space-16); margin-top: var(--space-16);">
          <div style="font-weight: var(--font-weight-bold); color: var(--color-text); margin-bottom: var(--space-8);">📊 ${currentLang === 'ko' ? "Devil's Advocate 결론" : "Devil's Advocate Conclusion"}:</div>
          <div style="color: var(--color-text-secondary); font-size: var(--font-size-sm);">${baseline.conclusion[currentLang]}</div>
        </div>
      </div>
    </div>
    
    <div class="card" style="margin-top: var(--space-20);">
      <h3 class="card-title">${evSlowdown.title[currentLang]}</h3>
      <div style="background-color: var(--color-bg-3); border: 2px solid var(--color-success); border-radius: var(--radius-lg); padding: var(--space-20); margin-top: var(--space-16);">
        ${evSlowdown.criticisms.map(criticism => `
          <div style="margin-bottom: var(--space-16);">
            <div style="font-weight: var(--font-weight-semibold); color: var(--color-text); margin-bottom: var(--space-8);">${criticism.point[currentLang]}</div>
            <ul style="margin: 0; padding-left: var(--space-20); font-size: var(--font-size-sm); color: var(--color-text-secondary);">
              ${criticism.details.map(detail => `<li style="margin-bottom: var(--space-4);">${detail[currentLang]}</li>`).join('')}
            </ul>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderCrossFunctionalReview() {
  const container = document.getElementById('crossfuncContent');
  const review = biasData.cross_functional.baseline;
  
  const deptNames = {
    finance: { ko: '재무팀 (CFO 관점)', en: 'Finance (CFO Perspective)' },
    operations: { ko: '운영팀 (COO 관점)', en: 'Operations (COO Perspective)' },
    sales: { ko: '영업팀 (Sales 관점)', en: 'Sales (Sales Perspective)' },
    supply_chain: { ko: '공급망팀 (CSCO 관점)', en: 'Supply Chain (CSCO Perspective)' }
  };
  
  container.innerHTML = `
    <div class="card">
      <h3 class="card-title">${translations[currentLang].department_review}</h3>
      <p style="color: var(--color-text-secondary); font-size: var(--font-size-sm); margin-bottom: var(--space-20);">
        ${currentLang === 'ko' ? '각 부서별로 구체적인 체크리스트와 신뢰도 근거를 표시합니다' : 'Display specific checklists and confidence rationale by each department'}
      </p>
      
      ${Object.keys(review).map(dept => {
        const deptData = review[dept];
        const confidenceColor = deptData.confidence >= 80 ? 'var(--color-success)' : deptData.confidence >= 70 ? 'var(--color-warning)' : 'var(--color-error)';
        
        return `
          <div style="background-color: var(--color-bg-1); border: 1px solid var(--color-card-border); border-radius: var(--radius-lg); padding: var(--space-20); margin-bottom: var(--space-20);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-16);">
              <h4 style="margin: 0; color: var(--color-text);">${deptNames[dept][currentLang]}</h4>
              <div>
                <span style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-right: var(--space-8);">${translations[currentLang].confidence_score}</span>
                <span style="font-size: var(--font-size-2xl); font-weight: var(--font-weight-bold); color: ${confidenceColor};">${deptData.confidence}%</span>
              </div>
            </div>
            
            <div style="margin-bottom: var(--space-16);">
              <div style="font-weight: var(--font-weight-semibold); color: var(--color-text); margin-bottom: var(--space-8);">${translations[currentLang].concerns}:</div>
              <ul style="margin: 0; padding-left: var(--space-20); font-size: var(--font-size-sm); color: var(--color-text-secondary);">
                ${deptData.concerns.map(concern => `<li style="margin-bottom: var(--space-4);">${concern[currentLang]}</li>`).join('')}
              </ul>
            </div>
            
            <div style="background-color: var(--color-surface); border-left: 3px solid var(--color-primary); padding: var(--space-12); border-radius: var(--radius-base); margin-bottom: var(--space-12);">
              <div style="font-weight: var(--font-weight-semibold); color: var(--color-text); margin-bottom: var(--space-4);">${translations[currentLang].recommendation}:</div>
              <div style="font-size: var(--font-size-sm); color: var(--color-text-secondary);">${deptData.recommendation[currentLang]}</div>
            </div>
            
            <div style="background-color: var(--color-surface); padding: var(--space-12); border-radius: var(--radius-base); font-size: var(--font-size-sm); color: var(--color-text-secondary); font-style: italic;">
              "${deptData.details[currentLang]}"
            </div>
          </div>
        `;
      }).join('')}
      
      <div style="background-color: var(--color-bg-2); border: 2px solid var(--color-warning); border-radius: var(--radius-lg); padding: var(--space-20); margin-top: var(--space-24);">
        <h4 style="margin: 0 0 var(--space-16) 0; color: var(--color-text);">${translations[currentLang].consensus_score}</h4>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: var(--space-16); margin-bottom: var(--space-16);">
          ${Object.keys(review).map(dept => {
            const score = review[dept].confidence;
            return `
              <div style="text-align: center;">
                <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); text-transform: uppercase; margin-bottom: var(--space-4);">${dept.replace('_', ' ')}</div>
                <div style="font-size: var(--font-size-2xl); font-weight: var(--font-weight-bold); color: var(--color-text);">${score}</div>
              </div>
            `;
          }).join('')}
        </div>
        <div style="text-align: center; padding-top: var(--space-16); border-top: 1px solid var(--color-border);">
          <div style="font-size: var(--font-size-sm); color: var(--color-text-secondary); margin-bottom: var(--space-4);">${currentLang === 'ko' ? '평균 신뢰도' : 'Average Confidence'}</div>
          <div style="font-size: var(--font-size-3xl); font-weight: var(--font-weight-bold); color: var(--color-warning);">80%</div>
          <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-top: var(--space-4);">
            ${currentLang === 'ko' ? '(표준편차: 4.1) - 신뢰도 양호하나 재무팀 검토 필요' : '(Std Dev: 4.1) - Good confidence but Finance review needed'}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderBlindSpots() {
  const container = document.getElementById('blindspotsContent');
  const blindSpots = biasData.blind_spots;
  
  container.innerHTML = `
    <div class="card">
      <h3 class="card-title">${translations[currentLang].blind_spot_title}</h3>
      <p style="color: var(--color-text-secondary); font-size: var(--font-size-sm); margin-bottom: var(--space-20);">
        ${currentLang === 'ko' ? 'AI가 자동으로 탐지한 숨겨진 위험 요소들입니다' : 'Hidden risk factors automatically detected by AI'}
      </p>
      
      ${blindSpots.map((spot, index) => `
        <div style="background-color: var(--color-bg-4); border-left: 4px solid var(--color-error); border-radius: var(--radius-lg); padding: var(--space-20); margin-bottom: var(--space-16);">
          <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: var(--space-12);">
            <div>
              <div style="font-size: var(--font-size-xs); color: var(--color-error); font-weight: var(--font-weight-semibold); margin-bottom: var(--space-4);">🚨 ${currentLang === 'ko' ? '탐지' : 'Detection'} ${index + 1}</div>
              <h4 style="margin: 0; color: var(--color-text);">${spot.title[currentLang]}</h4>
            </div>
            <div style="display: flex; gap: var(--space-8);">
              <span class="risk-badge risk-${spot.severity}">${translations[currentLang].severity}: ${translations[currentLang][spot.severity]}</span>
              <span class="risk-badge risk-${spot.probability === 'high' ? 'high' : 'medium'}">${translations[currentLang].probability}: ${translations[currentLang][spot.probability]}</span>
            </div>
          </div>
          
          <div style="background-color: var(--color-surface); padding: var(--space-12); border-radius: var(--radius-base); margin-bottom: var(--space-12); font-size: var(--font-size-sm); color: var(--color-text-secondary);">
            ${spot.description[currentLang]}
          </div>
          
          <div style="background-color: var(--color-bg-3); border-left: 3px solid var(--color-success); padding: var(--space-12); border-radius: var(--radius-base);">
            <div style="font-weight: var(--font-weight-semibold); color: var(--color-text); margin-bottom: var(--space-4);">${translations[currentLang].mitigation}:</div>
            <div style="font-size: var(--font-size-sm); color: var(--color-text-secondary);">${spot.mitigation[currentLang]}</div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderDecisionLog() {
  const container = document.getElementById('decisionlogContent');
  const logs = biasData.decision_log;
  
  container.innerHTML = `
    <div class="card">
      <h3 class="card-title">${translations[currentLang].decision_log_title}</h3>
      <p style="color: var(--color-text-secondary); font-size: var(--font-size-sm); margin-bottom: var(--space-20);">
        ${currentLang === 'ko' ? '각 가정과 의사결정이 변경될 때마다 추적 기록합니다' : 'Track each assumption and decision change'}
      </p>
      
      ${logs.map(log => `
        <div style="background-color: var(--color-bg-1); border: 1px solid var(--color-card-border); border-radius: var(--radius-lg); padding: var(--space-20); margin-bottom: var(--space-16);">
          <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: var(--space-12);">
            <div>
              <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-bottom: var(--space-4);">${log.timestamp}</div>
              <h4 style="margin: 0; color: var(--color-text);">${log.name[currentLang]}</h4>
            </div>
            <span class="risk-badge ${log.status === 'approved' ? 'risk-low' : 'risk-medium'}">${translations[currentLang]['status_' + log.status]}</span>
          </div>
          
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--space-16); margin-bottom: var(--space-12);">
            <div>
              <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-bottom: var(--space-4);">${translations[currentLang].original_value}</div>
              <div style="font-size: var(--font-size-lg); font-weight: var(--font-weight-semibold); color: var(--color-text);">${log.original_value}</div>
            </div>
            <div>
              <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-bottom: var(--space-4);">${translations[currentLang].proposed_value}</div>
              <div style="font-size: var(--font-size-lg); font-weight: var(--font-weight-semibold); color: var(--color-primary);">${log.proposed_value}</div>
            </div>
          </div>
          
          <div style="background-color: var(--color-surface); padding: var(--space-12); border-radius: var(--radius-base); margin-bottom: var(--space-12);">
            <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-bottom: var(--space-4);">${currentLang === 'ko' ? '근거' : 'Rationale'}</div>
            <div style="font-size: var(--font-size-sm); color: var(--color-text);">${log.rationale[currentLang]}</div>
          </div>
          
          <div style="display: flex; justify-content: space-between; align-items: center; padding-top: var(--space-12); border-top: 1px solid var(--color-border);">
            <div>
              <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary);">${translations[currentLang].decision_maker}</div>
              <div style="font-size: var(--font-size-sm); color: var(--color-text); font-weight: var(--font-weight-medium);">${log.decision_maker[currentLang]}</div>
            </div>
            <div style="text-align: right;">
              <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary);">${translations[currentLang].impact}</div>
              <div style="font-size: var(--font-size-sm); color: var(--color-error); font-weight: var(--font-weight-medium);">${log.impact[currentLang]}</div>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

// Setup Bias Controls
function setupBiasControls() {
  const biasMessages = {
    challenge_assumptions: {
      en: "Hidden Assumption: EV market will stabilize after 2024 slowdown. Challenge: What if structural shift to hybrid vehicles continues? Battery demand may plateau at lower levels than projected.",
      ko: "숨겨진 가정: EV 시장은 2024년 둔화 후 안정화될 것. 도전: 하이브리드 차량으로의 구조적 전환이 계속된다면? 배터리 수요가 예상보다 낮은 수준에서 정체될 수 있음.",
      zh: "隐藏假设：当前供应商关系将保持稳定。挑战：如果关键供应商面临财务困境或地缘政治限制怎么办？",
      ja: "隠れた仮定：現在のサプライヤー関係が安定を保つ。挑戦：主要サプライヤーが財政難や地政学的制約に直面したら？",
      es: "Supuesto oculto: Las relaciones actuales con proveedores se mantendrán estables. Desafío: ¿Qué pasa si los proveedores clave enfrentan dificultades financieras o restricciones geopolíticas?",
      fr: "Hypothèse cachée : Les relations actuelles avec les fournisseurs resteront stables. Défi : Et si les fournisseurs clés rencontraient des difficultés financières ou des contraintes géopolitiques ?"
    },
    devils_advocate: {
      en: "Devil's Advocate: ESS boom scenario assumes grid-scale storage adoption accelerates. Counter-view: Utility companies may delay investments due to regulatory uncertainty and budget constraints. ESS growth may be slower than projected.",
      ko: "반대 의견: ESS 호황 시나리오는 그리드 규모 저장장치 채택이 가속화된다고 가정. 반대 관점: 유틸리티 기업들이 규제 불확실성과 예산 제약으로 투자를 지연할 수 있음. ESS 성장은 예상보다 느릴 수 있음.",
      zh: "反对者观点：供应商多元化可能会增加比预期更多的复杂性和协调成本。考虑多个供应商之间质量不一致的风险。",
      ja: "反対意見：サプライヤーの多様化は予想以上に複雑性と調整コストを増加させる可能性があります。複数のサプライヤー間での品質の不一致のリスクを考慮してください。",
      es: "Punto de vista del abogado del diablo: La diversificación de proveedores puede aumentar la complejidad y los costos de coordinación más de lo anticipado. Considere el riesgo de inconsistencia de calidad entre múltiples proveedores.",
      fr: "Point de vue de l'avocat du diable : La diversification des fournisseurs peut augmenter la complexité et les coûts de coordination plus que prévu. Considérez le risque d'incohérence de qualité entre plusieurs fournisseurs."
    },
    cross_functional: {
      en: "Cross-functional Perspectives - Finance: Concerned about working capital impact. Operations: Worried about implementation bandwidth. Supply Chain: Focused on reliability metrics. Strategy: Emphasizing long-term positioning.",
      ko: "교차 기능 관점 - 재무: 운전자본 영향 우려. 운영: 구현 대역폭 걱정. 공급망: 신뢰성 지표에 집중. 전략: 장기 포지셔닝 강조.",
      zh: "跨职能视角 - 财务：关注营运资本影响。运营：担心实施带宽。供应链：专注于可靠性指标。战略：强调长期定位。",
      ja: "機能横断的視点 - 財務：運転資本への影響を懸念。運用：実装帯域幅を心配。サプライチェーン：信頼性指標に焦点。戦略：長期的な位置づけを強調。",
      es: "Perspectivas multifuncionales - Finanzas: Preocupado por el impacto del capital de trabajo. Operaciones: Preocupado por el ancho de banda de implementación. Cadena de suministro: Enfocado en métricas de confiabilidad. Estrategia: Enfatizando el posicionamiento a largo plazo.",
      fr: "Perspectives transversales - Finance : Préoccupé par l'impact sur le fonds de roulement. Opérations : Inquiet de la bande passante de mise en œuvre. Chaîne d'approvisionnement : Concentré sur les métriques de fiabilité. Stratégie : Mettant l'accent sur le positionnement à long terme."
    },
    blind_spot: {
      en: "Blind Spot Detection: Technology disruption risk - solid-state battery breakthroughs by competitors (Toyota, Samsung SDI) may make current lithium-ion capacity obsolete faster than 10-year depreciation assumes. Stranded asset risk not modeled.",
      ko: "맹점 탐지: 기술 파괴 리스크 - 경쟁사(토요타, 삼성SDI)의 전고체 배터리 돌파로 현재 리튬이온 설비가 10년 감가상각 가정보다 빠르게 구식화될 수 있음. 좌초 자산 리스크가 모델링되지 않음.",
      zh: "盲点检测：潜在的被忽视风险 - 新供应商地点之间的监管合规差异可能需要额外的认证时间表，而这些未纳入当前估计。",
      ja: "盲点検出：見落とされた潜在的なリスク - 新しいサプライヤーの場所間での規制遵守の違いにより、現在の見積もりに含まれていない追加の認証スケジュールが必要になる可能性があります。",
      es: "Detección de puntos ciegos: Riesgo potencialmente pasado por alto - las diferencias de cumplimiento regulatorio entre las nuevas ubicaciones de proveedores pueden requerir cronogramas de certificación adicionales no factorizados en las estimaciones actuales.",
      fr: "Détection d'angle mort : Risque potentiellement négligé - les différences de conformité réglementaire entre les nouveaux emplacements de fournisseurs peuvent nécessiter des calendriers de certification supplémentaires non pris en compte dans les estimations actuelles."
    }
  };
  
  document.querySelectorAll('.bias-controls button').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.i18n;
      const output = document.getElementById('biasOutput');
      const text = document.getElementById('biasText');
      
      if (biasMessages[key] && biasMessages[key][currentLang]) {
        text.textContent = biasMessages[key][currentLang];
        output.style.display = 'block';
      }
    });
  });
}

// Initialize on load
window.addEventListener('DOMContentLoaded', init);