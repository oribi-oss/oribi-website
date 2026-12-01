export const repository = 'https://github.com/samhoon000/Oribi';
export const releaseTag = 'v0.3.0';
export const guideSource = `${repository}/blob/${releaseTag}`;
export const setup = `import pandas as pd
from oribi import inspect

df = pd.DataFrame({
    "order_id": [101, 101, 102, 102],
    "product_id": [7, 8, 7, 8],
    "revenue": [25.0, 40.0, 30.0, -5.0],
})
context = inspect(df)`;

export interface Section {
  title: string;
  text?: string;
  code?: string;
  language?: 'python' | 'bash';
  usesQuickstart?: boolean;
  note?: string;
  table?: string[][];
  links?: Array<[string, string]>;
}
export interface Guide {
  slug: string;
  title: string;
  group: string;
  lead: string;
  source: string;
  sections: Section[];
}
export const guides: Guide[] = [
  {
    slug: '', title: 'Introduction', group: 'Getting started', source: 'README.md',
    lead: 'Learn what one row represents, which columns identify entities, and which calculations the observed data supports.',
    sections: [
      {title: 'From rows to context', text: 'An order ID can appear on several rows because an order contains several products. A distinct count of order IDs answers a different question from a count of rows. Oribi profiles your pandas DataFrame and collects the evidence for those decisions in a DatasetContext.'},
      {title: 'Read your first profile', code: setup + '\nprint(context.summary())', text: 'These four rows describe two orders. Inspect the frame once to compute its shape, candidate keys, likely row grain and analytical warnings.'},
      {title: 'Choose a starting point', links: [['Install the Python package','/docs/installation/'],['Work through the quickstart','/docs/quickstart/'],['Explore precomputed examples','/examples/']]}
    ]
  },
  {
    slug: 'installation', title: 'Installation', group: 'Getting started', source: 'pyproject.toml',
    lead: 'Install Oribi in the Python environment that holds your DataFrame.',
    sections: [
      {title: 'Requirements', text: 'Oribi 0.3.0 supports Python 3.10 through 3.14 and pandas 1.5.3 through 3.x. If you use pandas 1.5.3, pair it with NumPy 1.x.'},
      {title: 'Install from PyPI', text: 'Run this in your activated virtual environment or project terminal.', code: 'python -m pip install oribi', language: 'bash'},
      {title: 'Check your version', code: 'from importlib.metadata import version\n\nprint(version("oribi"))', links: [['View release files on PyPI','https://pypi.org/project/oribi/'],['Inspect a DataFrame','/docs/quickstart/']]}
    ]
  },
  {
    slug: 'quickstart', title: 'Quickstart', group: 'Getting started', source: 'examples/quickstart.py',
    lead: 'Follow one order-item dataset from a pandas DataFrame to a report you can share.',
    sections: [
      {title: 'Construct the dataset', text: 'Each order appears twice and each product appears in both orders. The negative revenue entry gives the profiler another analytical assumption to check.',code:setup},
      {title: 'Read the findings', text: 'Check uniqueness for each candidate, then read the likely grain alongside its supporting evidence.',code:'print(context.summary())\nfor key in context.candidate_keys:\n    print(key.columns, key.verified_unique)\nprint(context.grain)',usesQuickstart:true},
      {title: 'Render the result', text: 'Choose Markdown for a report, JSON for an application or bounded text for an AI prompt.',code:'report = context.to_markdown()\npayload = context.to_json(indent=2)\nprompt_context = context.to_context(max_chars=2_000)\nprint(prompt_context)',usesQuickstart:true, links:[['Configure profiling options','/docs/configuration/']]}
    ]
  },
  {
    slug:'core-concepts',title:'Core concepts',group:'Analytical guide',source:'oribi/models/context.py',
    lead:'Follow an observation through inference, guidance and export.',
    sections:[
      {title:'Observations and evidence',text:'Counts describe the supplied frame. Roles and grain interpret those observations. Evidence objects expose a code, a short statement and structured details that support an interpretation.'},
      {title:'The context snapshot',text:'Inspection gathers column observations, infers roles and keys, and builds recommendations, relationships, metrics and warnings. DatasetContext stores the result. Its serializers can render it repeatedly without reading the DataFrame again.'},
      {title:'Interpret confidence',text:'Confidence scores express the strength of heuristic support. Check a proposed business interpretation against the data owner’s definition before using it in a report.'}
    ]
  },
  {
    slug:'dataset-profiling',title:'Dataset profiling',group:'Analytical guide',source:'oribi/models/profile.py',
    lead:'Inspect the shape of a frame and measure its columns before interpreting their roles.',
    sections:[
      {title:'Frame and index',text:'The profile records shape, duplicate counts when available, and metadata for a meaningful index. A default unnamed RangeIndex has no separate index profile.',code:'print(context.profile.row_count, context.profile.column_count)\nprint(context.profile.duplicate_row_count)\nprint(context.profile.index)',usesQuickstart:true},
      {title:'Column observations',text:'A ColumnContext keeps its pandas dtype, logical type, statistics and cardinality. Non-missing observations determine distinct counts. Depending on type and configuration, statistics can include numeric summaries, category frequencies or datetime bounds.',code:'revenue = context.get_column("revenue")\nprint(revenue.statistics)\nprint(revenue.cardinality)',usesQuickstart:true},
      {title:'Work limits',text:'Beyond max_exact_rows, Oribi skips quantiles, composite-key scans and within-frame relationship scans. Single-column observations still run. Inspect profile.exact_row_limit_exceeded when interpreting an empty result.'}
    ]
  },
  {
    slug:'semantic-roles',title:'Semantic roles',group:'Analytical guide',source:'oribi/reasoning/semantic.py',
    lead:'A column’s storage type describes its representation. Its likely role helps you decide how to analyze it.',
    sections:[
      {title:'Identifiers and measures',text:'An integer column might contain customer IDs, category codes or amounts. Oribi weighs names, logical types and observed distributions to infer roles including identifier, measure, dimension, categorical, temporal, boolean, text and unknown.'},
      {title:'Inspect the supporting evidence',code:'for column in context.columns:\n    print(column.name, column.semantic.role)\n    for fact in column.semantic.evidence:\n        print(" ", fact.statement)',usesQuickstart:true},
      {title:'Review the interpretation',text:'An identifier often supports distinct counts. A dimension can support grouping. For a likely measure, review its units and aggregation guidance before adding or averaging values.'}
    ]
  },
  {
    slug:'keys-and-grain',title:'Keys and grain',group:'Analytical guide',source:'oribi/reasoning/keys.py',
    lead:'Find candidate identifiers and examine what a single row may represent.',
    sections:[
      {title:'Read a candidate key',text:'A verified key uniquely identifies every observed row and contains no missing components. Approximate candidates expose collisions and missing counts. Oribi tests eligible single columns and a bounded collection of two-column combinations.',code:'for key in context.candidate_keys:\n    print(key.columns, key.verified_unique, key.missing_count, key.duplicate_count)',usesQuickstart:true},
      {title:'Check the row grain',text:'In the quickstart, each order-product pair is unique while order_id repeats. Counting those records counts order-product observations. Counting distinct order IDs answers how many orders appear.',code:'print(context.grain)\nprint(len(df), df["order_id"].nunique())',usesQuickstart:true},
      {title:'Handle uncertain grain',text:'Grain can remain undetermined when evidence is weak or competing candidates are ambiguous. A verified key holds for the supplied frame. Confirm its intended scope before using it for future data.'}
    ]
  },
  {
    slug:'relationships',title:'Relationships',group:'Analytical guide',source:'oribi/profiling/relationships.py',
    lead:'Examine observed value mappings between columns of one DataFrame.',
    sections:[
      {title:'Read a directional mapping',text:'A functional dependency can appear when each observed value of one column maps to one value of another. Oribi records direction, coverage, paired observations and violations. These measurements help distinguish consistent mappings from approximate ones.'},
      {title:'Check support and coverage',code:'for link in context.relationships:\n    print(link.source_column, link.target_column, link.mapping_cardinality)\n    print(link.coverage, link.paired_row_count, link.violation_count)',usesQuickstart:true,note:'An empty collection can reflect the input, the selected columns or the configured scan limits. Cross-table joins require separate validation.'}
    ]
  },
  {
    slug:'metrics',title:'Metrics and aggregation',group:'Analytical guide',source:'oribi/reasoning/metrics.py',
    lead:'Read candidate SQL expressions together with their grain, evidence and caveats.',
    sections:[
      {title:'Inspect metric definitions',text:'When supported by the frame, Oribi proposes metrics such as distinct entity counts, additive totals, per-entity averages and ratios. Each definition includes its contributing columns, SQL and rationale.',code:'for metric in context.metrics:\n    print(metric.label, metric.sql)\n    print(metric.rationale, metric.caveats)',usesQuickstart:true},
      {title:'Review suggested operations',text:'Column-level recommendations describe whether operations such as a distinct count, sum or mean make analytical sense. Review each rationale before adapting the SQL to a particular database.',code:'for suggestion in context.get_column("revenue").recommendations:\n    print(suggestion.operation, suggestion.disposition, suggestion.rationale)',usesQuickstart:true}
    ]
  },
  {
    slug:'analytical-warnings',title:'Analytical warnings',group:'Analytical guide',source:'oribi/reasoning/rules.py',
    lead:'Investigate observations that could change an analytical conclusion.',
    sections:[
      {title:'Read a warning',text:'A repeated identifier, missing values, duplicate rows or a negative measure can affect calculations. Warnings carry a code and severity, with evidence and an analytical implication where available.',code:'for warning in context.warnings:\n    print(warning.code, warning.severity, warning.message)\n    print(warning.implication)',usesQuickstart:true},
      {title:'Temporal gaps and skew',text:'A gap warning requires a sufficiently regular datetime series. Compare it with the expected collection schedule. A skew warning concerns the distribution and how representative its mean may be. Identifying individual outlier records requires further analysis.'}
    ]
  },
  {
    slug:'output-formats',title:'Output formats',group:'Reference',source:'oribi/models/context.py',
    lead:'Render a single inspection for human readers, applications or AI prompts.',
    sections:[
      {title:'Choose a representation',table:[['Method','Use'],['summary()','Short overview of shape, likely grain and leading warnings.'],['to_markdown()','Human-readable report with evidence.'],['to_dict()','Structured Python dictionary of JSON-compatible data.'],['to_json()','Serialized JSON with configurable indentation.'],['to_context()','Compact text constrained by a character budget.']]},
      {title:'Export the snapshot',code:'structured = context.to_dict()\nprint(structured["schema_version"])\nprint(context.to_context(max_chars=1_200))',usesQuickstart:true,note:'Dictionary and JSON exports in 0.3.0 use schema version “2”. Allow for additions to fields when upgrading your application.'}
    ]
  },
  {
    slug:'data-handling',title:'Data handling',group:'Reference',source:'README.md',
    lead:'Control which details leave the local Python process.',
    sections:[
      {title:'During inspection',text:'Oribi profiles the DataFrame in memory. The returned snapshot has no reference to the frame, but its local statistics can contain sampled top values and exact bounds.'},
      {title:'Default exports',text:'Dictionary, JSON, Markdown and compact text omit sampled cell values and exact bounds by default. Structured exports can still include frequency counts. Names, counts, distributions and aggregates may disclose sensitive details. Review the rendered output before sharing.'},
      {title:'Opt in to values',text:'Use include_values=True on an export when you intend to include locally observed samples and bounds. summary() accepts no options. To disable top-value sampling during inspection, set top_k=0.',code:'local_report = context.to_markdown(include_values=True)\nshareable_draft = context.to_markdown()',usesQuickstart:true}
    ]
  },
  {
    slug:'configuration',title:'Configuration',group:'Reference',source:'oribi/api.py',
    lead:'Use ProfileOptions to bound expensive scans and control which observations are collected.',
    sections:[
      {title:'Configure an inspection',code:'from oribi import ProfileOptions, inspect\n\noptions = ProfileOptions(top_k=0, max_exact_rows=50_000)\nconfigured = inspect(df, options=options)\nprint(configured.profile.exact_row_limit_exceeded)',usesQuickstart:true},
      {title:'Available options',table:[['Option','Default','Effect'],['top_k','10','Number of sampled top values. Zero disables sampling.'],['include_quantiles','True','Compute numeric quantiles for eligible inputs.'],['max_exact_rows','100,000','Inclusive row limit for quantiles, composite keys and observed mappings.'],['max_key_columns','8','Maximum column candidates for composite-key checks.'],['max_relationships','40','Maximum number of observed mappings returned.'],['max_relationship_columns','40','Limits eligible columns in the relationship scan.'],['max_gap_examples','3','Maximum examples included in a temporal-gap warning.'],['max_gap_warnings','10','Bounds warnings produced by a temporal-gap check.']]}
    ]
  },
  {
    slug:'api-reference',title:'API reference',group:'Reference',source:'oribi/__init__.py',
    lead:'The public entry point accepts a pandas DataFrame and returns a DatasetContext.',
    sections:[
      {title:'inspect(df, *, options=None)',text:'Pass a DataFrame with unique string column labels. The keyword-only options argument accepts a ProfileOptions instance. Invalid inputs, including native complex-valued columns, raise InvalidInputError.'},
      {title:'DatasetContext',table:[['Attribute','Contents'],['profile','Dataset shape, duplicate counts and meaningful index metadata.'],['columns','Ordered ColumnContext objects for the input columns.'],['candidate_keys / grain','Candidate keys and a grain estimate with supporting evidence.'],['relationships','Observed mappings inside the frame.'],['metrics / warnings','Inferred metric definitions and analytical warnings.'],['schema_version','Version used in structured exports.']]},
      {title:'Lookup and serialization',table:[['Method','Returns'],['get_column(name)','ColumnContext by exact name. A missing name raises KeyError.'],['summary()','str'],['to_dict(*, include_values=False)','dict'],['to_json(*, indent=2, include_values=False)','str'],['to_markdown(*, include_values=False)','str'],['to_context(*, max_chars=8000, include_values=False)','str']]},
      {title:'ProfileOptions',text:'Construct the options object before inspection. The constructor validates boolean and integer settings and raises ValueError for invalid limits.',links:[['See parameter defaults and meanings','/docs/configuration/']]}
    ]
  },
  {
    slug:'limitations',title:'Limitations',group:'Reference',source:'README.md',
    lead:'Interpret analytical context in the scope of the data and checks used to produce it.',
    sections:[
      {title:'Supported inputs',text:'Load your data into a pandas DataFrame with unique string column labels. Convert timestamps to pandas datetime dtype for bounds and gap checks. Index values are profiled separately; promote them to columns when they should participate in key inference.'},
      {title:'Incomplete evidence',text:'Large frames can exceed exact scan limits. If pandas cannot compare rows, the duplicate check can be unavailable. Skipped checks and undetermined grain leave questions for a domain expert.'},
      {title:'Downstream responsibilities',text:'Oribi generates context and metric expressions. Your application supplies any database access, SQL execution and AI provider integration. Cross-table foreign-key checks, configurable semantic rules and individual outlier detection are outside the release’s scope.'}
    ]
  }
];

export function docUrl(guide: Guide) {
  return guide.slug ? `/docs/${guide.slug}/` : '/docs/';
}
export function headingId(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
