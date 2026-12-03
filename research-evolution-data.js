window.SAE_EVOLUTION = {
  title: "From Computation to Language Models",
  subtitle: "A source-grounded map of how ten foundational works develop ideas across computation, information, learning, search and language.",
  phases: [
    {
      id:"foundations", name:"I · Formal foundations", years:"1936–1948",
      summary:"The first two papers establish formal ways to describe what computation can do and how information can be measured and communicated.",
      papers:["p1","p2"],
      connection:"Turing formalises effective procedures and universal computation. Shannon formalises information and communication limits. They address different questions, but both replace vague intuitions with precise mathematical models."
    },
    {
      id:"learning", name:"II · Learning and representation", years:"1958–1986",
      summary:"The focus shifts from defining computation to modelling systems that can adapt from experience and develop internal representations.",
      papers:["p3","p4","p6"],
      connection:"Rosenblatt proposes a probabilistic connectionist account of learning and memory. Minsky and Papert examine geometric properties and representational limitations of perceptrons. Rumelhart, Hinton and Williams present back-propagation as a method for adjusting weights so hidden representations can be learned."
    },
    {
      id:"web", name:"III · Large-scale information systems", years:"1998",
      summary:"The Web creates a different challenge: organising, indexing and ranking information distributed across an enormous network of documents.",
      papers:["p7"],
      connection:"Brin and Page combine crawling and indexing with hyperlink structure, PageRank and anchor text. The emphasis is not neural learning, but retrieval and ranking at Web scale."
    },
    {
      id:"deep-learning", name:"IV · Deep learning at scale", years:"2012",
      summary:"Large labelled datasets, GPU computation and architectural choices make deep convolutional networks highly effective for image classification.",
      papers:["p8"],
      connection:"AlexNet builds on multilayer neural-network learning and combines convolutional layers, ReLU, dropout, data augmentation and GPU implementation. It is a concrete large-scale vision system, not a general language model."
    },
    {
      id:"attention", name:"V · Attention and foundation models", years:"2017–2020",
      summary:"Attention-based sequence models become a foundation for large language models that can perform tasks from instructions and examples in context.",
      papers:["p9","p10"],
      connection:"The Transformer removes recurrence and convolution from its sequence-transduction architecture and uses attention with positional information. GPT-3 scales an autoregressive Transformer and evaluates zero-shot, one-shot and few-shot prompting without task-specific gradient updates."
    }
  ],
  links: [
    {from:"p1",to:"p9",label:"Formal computation → attention-based architectures",note:"A broad conceptual connection: later neural sequence models are computational systems, but the Transformer paper does not present itself as a direct implementation of Turing's machine."},
    {from:"p3",to:"p4",label:"Perceptron model ↔ geometric limits",note:"The Minsky–Papert book studies the geometry and limitations of perceptron classes. Keep its scan limitations in mind when making detailed claims."},
    {from:"p3",to:"p6",label:"Connectionist learning → learned hidden representations",note:"Both works concern adjustable connections and learning. The 1986 paper gives a systematic gradient-based procedure for multilayer networks."},
    {from:"p6",to:"p8",label:"Multilayer learning → deep convolutional vision",note:"Back-propagation provides a learning procedure relevant to multilayer networks; AlexNet demonstrates a deep CNN trained at large scale."},
    {from:"p8",to:"p9",label:"Convolutional networks ↔ attention architectures",note:"These are different architectural approaches. AlexNet addresses image classification; the Transformer paper addresses sequence transduction."},
    {from:"p9",to:"p10",label:"Transformer → GPT-3",note:"GPT-3 uses an autoregressive Transformer architecture and studies scaling and in-context task performance."},
    {from:"p2",to:"p7",label:"Information and communication ↔ Web retrieval",note:"A useful cross-field analogy: Shannon studies information transmission; Brin and Page study finding and ranking information on the Web. They are not presented as a direct lineage."}
  ],
  cautions: [
    "A chronological sequence is not proof that one paper directly influenced another. The links above distinguish broad conceptual relationships from explicit architectural reuse.",
    "The Minsky–Papert source supplied for this site is a scan. Only visible front matter and contents were reviewed; detailed chapter claims are intentionally qualified.",
    "The back-propagation paper is a four-page scan. Its central procedure was reviewed visually; do not treat it as a complete modern deep-learning textbook.",
    "The 2012 AlexNet benchmark figures must be quoted with their dataset and test-set context. Do not compare error rates across papers as if they used identical evaluations."
  ],
  synthesis: [
    {title:"What changes across the decades?",body:"The central problem moves from defining effective computation, to quantifying information, to learning representations, to retrieving information at Web scale, and then to training large neural architectures for vision and language."},
    {title:"What stays consistent?",body:"Each work introduces a model that makes a difficult problem precise: a machine, a probabilistic communication source, a connectionist network, a geometric classifier, a distributed event order, a gradient procedure, a ranking system, a convolutional network or an attention-based language model."},
    {title:"How should these papers be studied?",body:"For each paper, identify the problem, the model or system proposed, the main mechanism, the evidence or result, and the limitations. Then compare papers only where their goals and assumptions are meaningfully related."}
  ]
};