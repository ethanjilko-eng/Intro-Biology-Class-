/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Module } from './types';

export const COURSE_MODULES: Module[] = [
  {
    id: 'm1',
    title: 'Foundations of Life',
    description: 'Investigate the molecular logic of living systems, biological thermodynamics, and the architecture of the scientific method.',
    lessons: [
      { 
        id: 'm1-l1', 
        title: 'The Chemical Context of Life', 
        duration: '15 min', 
        moduleName: 'Foundations of Life • Module 1',
        content: 'Life is an emergent property of complex chemical interactions. We begin by analyzing the fundamental building blocks of matter as they apply to biological systems. The properties of water occupy a central role here; its high specific heat, heat of vaporization, and cohesive/adhesive properties are not merely incidental but are essential for thermal regulation and nutrient transport. We further examine the four classes of macromolecules: carbohydrates for energy and structure, lipids for membrane integrity and signaling, proteins as catalytic and structural workhorses, and nucleic acids as the repository of hereditary information. Understanding the geometry of a carbon atom—its tetravalence—is key to grasping the diversity of organic molecules.',
        keyConcept: {
          title: 'Macromolecular Architecture',
          description: 'The structure of a biological molecule is inextricably linked to its function. Polystyrene-like polymerization of monomers through dehydration synthesis creates the vast complexity of life.',
          items: ['Tetravalence', 'Hydrogen Bonding', 'Dehydration Synthesis', 'Hydrolysis']
        },
        interactiveCheckpoint: {
          question: 'In the context of protein folding, which level of structure is primarily stabilized by hydrogen bonds between backbone atoms?',
          options: [
            { name: 'Primary Structure', correct: false },
            { name: 'Secondary Structure', correct: true },
            { name: 'Tertiary Structure', correct: false },
            { name: 'Quaternary Structure', correct: false }
          ],
          hint: 'Think about alpha-helices and beta-pleated sheets.'
        },
        contextualInsights: {
          thinkAboutIt: 'How does the "hydrophobic effect" drive the spontaneous folding of proteins in an aqueous environment?',
          clinicalLink: 'Misfolded proteins are the underlying cause of proteopathies like Alzheimer\'s and Creutzfeldt-Jakob disease.'
        }
      },
      { 
        id: 'm1-l2', 
        title: 'Thermodynamics & Bioenergetics', 
        duration: '12 min', 
        moduleName: 'Foundations of Life • Module 1',
        content: 'Living systems do not violate the laws of physics; they exploit them. The first law of thermodynamics (energy conservation) and the second law (entropy increase) dictate the energetic "budget" of a cell. We introduce the concept of Gibbs Free Energy (ΔG). Exergonic reactions release free energy and are spontaneous, whereas endergonic reactions require an input of energy. Metabolism is the sum of these chemical reactions. Cells utilize "energy coupling," where the exergonic hydrolysis of ATP drives endergonic cellular processes. Enzymes act as biological catalysts, lowering the activation energy barrier without being consumed in the process, thus enabling life-sustaining reaction rates.',
        keyConcept: {
          title: 'Gibbs Free Energy (ΔG)',
          description: 'The spontaneity of a reaction is determined by the change in enthalpy and entropy. A negative ΔG signifies an available energy source for cellular work.',
          items: ['Enthalpy (H)', 'Entropy (S)', 'Exergonic', 'Endergonic']
        },
        interactiveCheckpoint: {
          question: 'Which statement accurately describes an exergonic reaction?',
          options: [
            { name: 'ΔG is positive and the reaction is non-spontaneous', correct: false },
            { name: 'ΔG is negative and the reaction is spontaneous', correct: true },
            { name: 'ΔG is zero and the reaction is at equilibrium', correct: false },
            { name: 'The reaction requires an input of external energy', correct: false }
          ]
        },
        contextualInsights: {
          thinkAboutIt: 'If the universe as a whole tends toward maximum entropy/disorder, how can biological systems maintain such high levels of organization?',
          clinicalLink: 'Many metabolic disorders, such as Leigh syndrome, arise from defects in the cellular energy-coupling machinery.'
        }
      },
      { 
        id: 'm1-l3', 
        title: 'Epistemology & Scientific Inquiry', 
        duration: '10 min', 
        moduleName: 'Foundations of Life • Module 1',
        content: 'Scientific inquiry is a rigorous, evidence-based methodology for understanding the natural world. It relies on the principle of falsifiability—a hypothesis must be capable of being disproven. We distinguish between inductive reasoning (specific observations to general principles) and deductive reasoning (general principles to specific predictions). A robust experimental design utilizes controlled variables to isolate the effects of a single independent variable. Furthermore, we explore the social nature of science: the peer-review process, reproducibility, and the importance of statistical significance (p-values) in validating experimental findings.',
        keyConcept: {
          title: 'The Logic of Inquiry',
          description: 'Science is a self-correcting process. Theories are not static "truths" but are dynamic frameworks that change as new evidence emerges.',
          items: ['Falsifiability', 'Control Groups', 'Statistical Significance', 'Peer Review']
        },
        interactiveCheckpoint: {
          question: 'What distinguishes a scientific "Theory" from a "Hypothesis"?',
          options: [
            { name: 'A Theory is just a guess, a Hypothesis is proven', correct: false },
            { name: 'A Theory is a broad, evidence-backed explanation', correct: true },
            { name: 'A Theory can be disproven, a Hypothesis cannot', correct: false },
            { name: 'There is no difference in scientific terminology', correct: false }
          ]
        },
        contextualInsights: {
          thinkAboutIt: 'How does the "Null Hypothesis" facilitate objective statistical testing?',
          clinicalLink: 'The gold standard for pharmaceutical validation is the double-blind, randomized controlled trial.'
        }
      }
    ]
  },
  {
    id: 'm2',
    title: 'Cellular Biology',
    description: 'From membrane dynamics to signal transduction: a deep dive into the machinery of eukaryotic and prokaryotic systems.',
    lessons: [
      { 
        id: 'm2-l1', 
        title: 'Membrane Dynamics & Transport', 
        duration: '15 min', 
        moduleName: 'Cellular Biology • Module 2',
        content: 'The plasma membrane is far from a static barrier; it is a "fluid mosaic" of phospholipids, proteins, and carbohydrates. Phospholipids are amphipathic, forming a bilayer that is semi-permeable. We analyze the mechanisms of transport: passive diffusion (following the concentration gradient), facilitated diffusion (via channel or carrier proteins), and active transport (requiring ATP to move solutes against their gradient). The sodium-potassium pump is a quintessential example of active transport, maintaining the electrochemical gradients essential for nerve impulse transmission. We also discuss osmosis—the movement of water across a membrane—and its implications for cell tonicity (hypertonic, hypotonic, isotonic environments).',
        keyConcept: {
          title: 'The Fluid Mosaic Model',
          description: 'Membrane fluidity is regulated by temperature and lipid composition, including cholesterol as a temperature buffer.',
          items: ['Amphipathic', 'Selective Permeability', 'Electrochemical Gradient', 'Tonicity']
        },
        interactiveCheckpoint: {
          question: 'If a cell is placed in a hypertonic solution, what will occur?',
          options: [
            { name: 'Water will enter the cell, causing it to swell', correct: false },
            { name: 'Water will leave the cell, causing it to shrivel', correct: true },
            { name: 'No net movement of water will occur', correct: false },
            { name: 'Solutes will enter the cell to reach equilibrium', correct: false }
          ],
          hint: 'Hyper- means high concentration of solutes outside.'
        },
        contextualInsights: {
          thinkAboutIt: 'How do extremophiles, such as those in hydrothermal vents, adapt their membrane composition to maintain fluidity?',
          clinicalLink: 'Cystic Fibrosis is caused by a defect in the CFTR chloride ion channel, disrupting osmotic balance in lung tissues.'
        }
      },
      { 
        id: 'm2-l2', 
        title: 'Signal Transduction Pathways', 
        duration: '18 min', 
        moduleName: 'Cellular Biology • Module 2',
        content: 'Cells do not exist in isolation; they are constantly communicating. Cell signaling involves three stages: Reception, Transduction, and Response. Ligands (signaling molecules) bind to specific receptors—such as G protein-coupled receptors (GPCRs) or receptor tyrosine kinases (RTKs). This triggers a phosphorylation cascade, often mediated by protein kinases, which amplifies the signal. Second messengers like cAMP or Ca2+ ions further propagate the message. The ultimate response might be a change in gene expression or the activation of an enzyme. We also examine the concept of "apoptosis" or programmed cell death, which is vital for developmental processes and the removal of damaged cells.',
        keyConcept: {
          title: 'Signal Cascades',
          description: 'The amplification of a signal allows a small number of ligands to trigger a massive cellular response.',
          items: ['Ligand', 'G-Protein', 'Kinase', 'Second Messenger']
        },
        interactiveCheckpoint: {
          question: 'The addition of a phosphate group to a protein by a kinase usually serves what purpose?',
          options: [
            { name: 'To degrade the protein', correct: false },
            { name: 'To change for the protein\'s activity (on/off)', correct: true },
            { name: 'To move the protein across the membrane', correct: false },
            { name: 'To increase the protein\'s mass', correct: false }
          ]
        },
        contextualInsights: {
          thinkAboutIt: 'How can a single ligand, like adrenaline, trigger different responses in different cell types?',
          clinicalLink: 'Many modern cancers involve mutated signaling pathways that result in "always-on" growth signals.'
        }
      },
      { 
        id: 'm2-l3', 
        title: 'Cell Cycle & Regulation', 
        duration: '14 min', 
        moduleName: 'Cellular Biology • Module 2',
        content: 'The cell cycle is a meticulously controlled sequence of events. Interphase (G1, S, G2 phases) is followed by mitosis (PMAT) and cytokinesis. Checkpoints at G1, G2, and M ensure that the DNA is replicated correctly and that the chromosomes are properly aligned before division proceeds. These checkpoints are governed by internal signals—cyclins and cyclin-dependent kinases (CDKs). Loss of cell cycle control is the hallmark of malignancy. We also contrast mitosis (producing identical diploid cells) with meiosis (producing diverse haploid gametes), focusing on how "crossing over" in Prophase I of meiosis increases genetic variation.',
        keyConcept: {
          title: 'Cell Cycle Checkpoints',
          description: 'Molecular "brakes" prevent the cell from dividing under unfavorable or hazardous conditions.',
          items: ['Cyclin-CDK Complex', 'Sister Chromatids', 'Homologous Pairs', 'Nondisjunction']
        },
        interactiveCheckpoint: {
          question: 'During which phase of the cell cycle is DNA actually replicated?',
          options: [
            { name: 'G1 Phase', correct: false },
            { name: 'S Phase', correct: true },
            { name: 'G2 Phase', correct: false },
            { name: 'Mitosis', correct: false }
          ]
        },
        contextualInsights: {
          thinkAboutIt: 'Why is meiosis II more similar to mitosis than meiosis I is?',
          clinicalLink: 'Chemotherapy agents often target cells during different phases of the cell cycle to stop rapid proliferation.'
        }
      }
    ]
  },
  {
    id: 'm3',
    title: 'Genetics & Bioinformatics',
    description: 'The digital logic of life: from Mendelian heredity to the molecular intricacies of gene expression and editing.',
    lessons: [
      { 
        id: 'm3-l1', 
        title: 'The Central Dogma', 
        duration: '20 min', 
        moduleName: 'Genetics • Module 3',
        content: 'The flow of genetic information follows the "Central Dogma": DNA → RNA → Protein. Transcription occurs in the nucleus, where RNA polymerase synthesizes a complementary mRNA strand from a DNA template. This mRNA is then processed (intron splicing, 5\' cap, poly-A tail) and exported to the cytoplasm. Translation occurs at the ribosome, where codons (triplets of nucleotides) are decoded into amino acids via tRNA molecules. We examine the universal nature of the genetic code and the redundancy/wobble effect. Regulation of gene expression allows cells with identical genomes (like a neuron and a skin cell) to have vastly different proteomes and functions.',
        keyConcept: {
          title: 'Gene Expression Control',
          description: 'Regulation can occur at transcriptional, post-transcriptional, translational, or post-translational levels.',
          items: ['RNA Polymerase', 'Promoter', 'Exon Splicing', 'Anticodon']
        },
        interactiveCheckpoint: {
          question: 'What is the role of tRNA in the cell?',
          options: [
            { name: 'To carry the genetic code from the nucleus', correct: false },
            { name: 'To translate mRNA into an amino acid sequence', correct: true },
            { name: 'To catalyze the formation of peptide bonds', correct: false },
            { name: 'To replicate DNA before division', correct: false }
          ],
          hint: 'Think "transfer" of amino acids.'
        },
        contextualInsights: {
          thinkAboutIt: 'If every cell in your body has the same DNA, how can we have hundreds of different cell types?',
          clinicalLink: 'Epigenetic modifications—like DNA methylation—can turn genes off without changing the sequence, influencing disease risk.'
        }
      },
      { 
        id: 'm3-l2', 
        title: 'Non-Mendelian Genetics & Variation', 
        duration: '15 min', 
        moduleName: 'Genetics • Module 3',
        content: 'While Mendel laid the groundwork, inheritance is often more complex than simple dominant-recessive relationships. We explore incomplete dominance (blended phenotypes), codominance (both alleles expressed, e.g., blood types), and pleiotropy (one gene affecting multiple traits). Polygenic inheritance involves multiple genes contributing to a single quantitative character, like human height or skin color. We also discuss sex-linked traits, which show unique inheritance patterns due to their location on the X or Y chromosomes. Genetic variation is further fueled by mutations—from point mutations to chromosomal aberrations like trisomy 21.',
        keyConcept: {
          title: 'Complex Inheritence',
          description: 'The phenotype of an organism is a product of its genotype and its environment (the norm of reaction).',
          items: ['Incomplete Dominance', 'Epistasis', 'Linkage', 'Aneuploidy']
        },
        interactiveCheckpoint: {
          question: 'In blood types, someone with type AB blood is an example of which phenomenon?',
          options: [
            { name: 'Pleiotropy', correct: false },
            { name: 'Incomplete Dominance', correct: false },
            { name: 'Codominance', correct: true },
            { name: 'Epistasis', correct: false }
          ]
        },
        contextualInsights: {
          thinkAboutIt: 'Why are males more likely to express X-linked recessive disorders than females?',
          clinicalLink: 'Genome-wide association studies (GWAS) are used to find genetic markers for polygenic diseases like Type 2 diabetes.'
        }
      }
    ]
  },
  {
    id: 'm4',
    title: 'Evolutionary Theory',
    description: 'The unifying framework of biological sciences: mechanics of selection, population genetics, and phylogenetic history.',
    lessons: [
      { 
        id: 'm4-l1', 
        title: 'Mechanisms of Microevolution', 
        duration: '18 min', 
        moduleName: 'Evolution • Module 4',
        content: 'Evolution is fundamentally a change in allele frequencies within a population over time. While natural selection is the only mechanism that consistently leads to adaptation, other forces play significant roles. Genetic drift involves random fluctuations in allele frequencies, particularly impactful in small populations (bottleneck and founder effects). Gene flow occurs when individuals migrate between populations, reducing differences over time. We introduce the Hardy-Weinberg equilibrium as a null model; if its five conditions are met (no mutation, random mating, no selection, large population, no gene flow), the population is not evolving.',
        keyConcept: {
          title: 'The Hardy-Weinberg Principle',
          description: 'A mathematical baseline to measure whether evolutionary forces are at work in a population.',
          items: ['Allele Frequency', 'Genetic Drift', 'Gene Flow', 'Mutation']
        },
        interactiveCheckpoint: {
          question: 'Which evolutionary force results from random chance rather than environmental fitness?',
          options: [
            { name: 'Natural Selection', correct: false },
            { name: 'Gene Flow', correct: false },
            { name: 'Genetic Drift', correct: true },
            { name: 'Assortative Mating', correct: false }
          ],
          hint: 'Think "small population accident."'
        },
        contextualInsights: {
          thinkAboutIt: 'Can evolution occur without genetic variation?',
          clinicalLink: 'Population genetics helps researchers track the spread of drug-resistant pathogens in real-time.'
        }
      },
      { 
        id: 'm4-l2', 
        title: 'Macroevolution & Speciation', 
        duration: '16 min', 
        moduleName: 'Evolution • Module 4',
        content: 'Speciation is the bridge between microevolutionary changes and the vast diversity of the fossil record. We define the Biological Species Concept (reproductive isolation) and its limitations. Allopatric speciation occurs via geographic isolation, whereas sympatric speciation occurs within the same area, often through polyploidy or habitat differentiation. We study macroevolutionary patterns like "punctuated equilibrium" versus gradualism. Phylogenetics uses molecular and morphological data to reconstruct the evolutionary history of organisms, represented as branching "Trees of Life." Convergent evolution reminds us that similar environments can lead to analogous structures in unrelated lineages.',
        keyConcept: {
          title: 'Phylogenetic Systematics',
          description: 'Clades are groups that include an ancestor and all its descendants. Only monophyletic groups are considered valid in modern systematics.',
          items: ['Allopatric', 'Sympatric', 'Analogous', 'Homologous']
        },
        interactiveCheckpoint: {
          question: 'What term describes structures that look similar but evolved independently (e.g., bird wings and butterfly wings)?',
          options: [
            { name: 'Homologous', correct: false },
            { name: 'Vestigial', correct: false },
            { name: 'Analogous', correct: true },
            { name: 'Synapomorphic', correct: false }
          ]
        },
        contextualInsights: {
          thinkAboutIt: 'Why is the Biological Species Concept difficult to apply to asexual organisms or fossil records?',
          clinicalLink: 'Phylogenetic analysis of viruses, like Influenza, is essential for predicting which strains will be most prevalent in a given season.'
        }
      }
    ]
  }
];

export const MODULE_QUIZZES: Record<string, QuizQuestion[]> = {
  m1: [
    {
      id: 'q1-1',
      question: 'Which property of water allows it to move against gravity in plants?',
      options: ['High Specific Heat', 'Cohesion and Adhesion', 'Density Anomaly', 'Ionic Dissociation'],
      correctAnswer: 1
    },
    {
      id: 'q1-2',
      question: 'In the equation ΔG = ΔH - TΔS, what must be true for a reaction to be spontaneous?',
      options: ['ΔG must be positive', 'ΔG must be negative', 'ΔH must be positive', 'ΔS must be negative'],
      correctAnswer: 1
    },
    {
      id: 'q1-3',
      question: 'A carbon atom can form how many covalent bonds?',
      options: ['2', '4', '6', '8'],
      correctAnswer: 1
    },
    {
      id: 'q1-4',
      question: 'Which macromolecule is primary responsible for long-term energy storage in animals?',
      options: ['Starch', 'Glycogen', 'Triglycerides', 'Polypeptides'],
      correctAnswer: 2
    },
    {
      id: 'q1-5',
      question: 'What is the characteristic of a scientific hypothesis?',
      options: ['It is a proven fact', 'It must be falsifiable', 'It is based on consensus', 'It cannot be tested'],
      correctAnswer: 1
    }
  ],
  m2: [
    {
      id: 'q2-1',
      question: 'The Na+/K+ pump moves ions against their gradients using ATP. This is an example of:',
      options: ['Facilitated Diffusion', 'Active Transport', 'Secondary Transport', 'Passive Osmosis'],
      correctAnswer: 1
    },
    {
      id: 'q2-2',
      question: 'Which organelle is responsible for the sorting and shipping of proteins?',
      options: ['Endoplasmic Reticulum', 'Lysosome', 'Golgi Apparatus', 'Peroxisome'],
      correctAnswer: 2
    },
    {
      id: 'q2-3',
      question: 'A G-protein coupled receptor (GPCR) is a type of:',
      options: ['Ligand', 'Transmembrane Receptor', 'Kinase Enzyme', 'Second Messenger'],
      correctAnswer: 1
    },
    {
      id: 'q2-4',
      question: 'In which phase of mitosis do sister chromatids pull apart?',
      options: ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'],
      correctAnswer: 2
    },
    {
      id: 'q2-5',
      question: 'Crossing over during Meiosis I occurs between:',
      options: ['Sister Chromatids', 'Homologous Chromosomes', 'Non-homologous Chromosomes', 'Centromeres'],
      correctAnswer: 1
    }
  ],
  m3: [
    {
      id: 'q3-1',
      question: 'According to the Central Dogma, information flow is:',
      options: ['DNA -> Protein -> RNA', 'RNA -> DNA -> Protein', 'DNA -> RNA -> Protein', 'Protein -> RNA -> DNA'],
      correctAnswer: 2
    },
    {
      id: 'q3-2',
      question: 'An organism with genotype AaBb undergoes independent assortment. Its gametes will be:',
      options: ['Aa, Bb', 'AB, ab', 'AB, Ab, aB, ab', 'AA, aa, BB, bb'],
      correctAnswer: 2
    },
    {
      id: 'q3-3',
      question: 'Epigenetics involves changes to:',
      options: ['The DNA sequence itself', 'Gene expression without sequence change', 'The number of chromosomes', 'The ribosome structure'],
      correctAnswer: 1
    },
    {
      id: 'q3-4',
      question: 'What occurs during the splicing of mRNA?',
      options: ['Exons are removed', 'Introns are removed', 'Promoters are added', 'Amino acids are linked'],
      correctAnswer: 1
    },
    {
      id: 'q3-5',
      question: 'Hemophilia is an X-linked recessive disorder. A carrier mother and unaffected father have a son. What is the chance he has the disorder?',
      options: ['0%', '25%', '50%', '100%'],
      correctAnswer: 2
    }
  ],
  m4: [
    {
      id: 'q4-1',
      question: 'The bottleneck effect is a specific example of:',
      options: ['Natural Selection', 'Genetic Drift', 'Gene Flow', 'Non-random Mating'],
      correctAnswer: 1
    },
    {
      id: 'q4-2',
      question: 'Which condition is NOT required for Hardy-Weinberg equilibrium?',
      options: ['No mutation', 'Random mating', 'Large population size', 'Active migration'],
      correctAnswer: 3
    },
    {
      id: 'q4-3',
      question: 'Speciation that occurs due to a physical geographic barrier is called:',
      options: ['Allopatric', 'Sympatric', 'Parapatric', 'Peripatric'],
      correctAnswer: 0
    },
    {
      id: 'q4-4',
      question: 'Whales have pelvic bones that serve no apparent function. These are:',
      options: ['Homologous structures', 'Analogous structures', 'Vestigial structures', 'Adaptive structures'],
      correctAnswer: 2
    },
    {
      id: 'q4-5',
      question: 'Natural selection acts directly on:',
      options: ['Genotypes', 'Phenotypes', 'Alleles', 'Gametes'],
      correctAnswer: 1
    }
  ]
};

export const APP_THEME = {
  colors: {
    primary: '#166534', // emerald-800
    secondary: '#dcfce7', // emerald-100
    accent: '#f59e0b', // amber-500
    background: '#f8fafc', // slate-50
    text: '#0f172a', // slate-900
  }
};

