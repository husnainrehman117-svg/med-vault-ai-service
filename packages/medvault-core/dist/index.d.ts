import { ethers, Provider } from 'ethers';

type NetworkKey = "sepolia" | "hardhat";
interface MedVaultConfig {
    networkKey: NetworkKey;
    rpcUrl: string;
    subgraphUrl: string;
    /** When true, skip on-chain sponsor verification (testnet convenience). */
    sponsorOpenAccess?: boolean;
    relayerUrl?: string;
    /** Comma-separated relayer base URLs (P3.1 multi-relayer). */
    relayerUrls?: string[];
    maxEthPerTx?: string;
    /** When true, write tools are disabled even if MCP_PRIVATE_KEY is set. */
    readOnly?: boolean;
}
declare const ETHEREUM_SEPOLIA_CHAIN_ID = 11155111n;
declare const DEFAULT_RPC_URL = "https://ethereum-sepolia-rpc.publicnode.com";
declare function loadConfigFromEnv(env?: NodeJS.ProcessEnv): MedVaultConfig;

var arbitrum = {
	Reclaim: "0x9F0472FD02Ca1BC2d6C3A1702803Ba822C7C7E91",
	Semaphore: "0x9c04BEb93d3c84f94A89e4102a24475e29084dBE",
	SemaphoreVerifier: "0x058C9A4D97f338fdec082da0E2965ac3E9191b65"
};
var sepolia = {
	AnonymousPatientRegistry: "0xdBf95d38b89d4aA87767A1FEb7d544b938668827",
	SponsorRegistry: "0xCBD45e3fC20C646CCE77F386aA60d256A78dAa23",
	TrialManager: "0x05B1e4a97F460F1D59f8818c82Bd1b1Eb9C9e0ac",
	ConsentManager: "0xeF18Fc848183920d5b5E6d932a6B92559922aED3",
	DataAccessLog: "0xF794A2ca0ed3E1c8401557a21a07cE4f40a8D913",
	MedVaultRegistry: "0x05643CB59CcBe8eD61B637993e6FAfcDeC8Cae2D",
	EligibilityEngine: "0x9e2C21aB3C0D6060BbACfb4c2d11719703093b7e",
	SponsorIncentiveVault: "0x5Ac9E00F0F58144926404D33638AD3c2BB496283",
	TrialMilestoneManager: "0x5Bde26Ee42e6F317697065762751b2B407c34bc7",
	MedVaultAutomation: "0x8310cF1984A591a19d06819730bf92666B622D2f",
	ConfidentialETH: "0xfCCe6aAE4124E5B1eB78e526C124a304c8CbE1e1",
	StakingManager: "0x042050F7b2C3563a2e0B840117CC3009dF883999",
	EncryptedConsentGate: "0xbC3e7C79E9f7905b95660b7287e64F01F3775a8E",
	EncryptedScoreLeaderboard: "0x0de74E03781954DFE16D5bdEcD48013b1462D0A4",
	HonkVerifier: "0x76A5De12f97a6D6Fcd390437F8e7c5BBFf5Bf88E",
	EligibilityVerifier: "0x76A5De12f97a6D6Fcd390437F8e7c5BBFf5Bf88E",
	Semaphore: "0x8A1fd199516489B0Fb7153EB5f075cDAC83c693D",
	Reclaim: "0x4D1ee04EB5CeE02d4C123d4b67a86bDc7cA2E62A",
	ReclaimSemaphore: "0x02991C5f64a463C41dE158692Cc5A603cAA2ad00",
	SemaphoreVerifier: "0xe4377A529A47Ba2fBE34EfA6B0a4A8cD12eb93BC",
	HonkVerifierVkFingerprint: "4ae6e30085c29752779afee1d0a4e01217133aa328088b410b1b5035633e9fd1",
	PatientDocumentStore: "0xA6095acAdc5e3B8b621812Ba3CD44Bca7C6B8f85",
	EligibilityComputeLib: "0x6614193017fB0c6F8c0CDCE659e04800b4e029f3",
	VaultDistributionLib: "0x117ed6710497F0f517324b74a3fd8feCCAa91800",
	VaultConfidentialLib: "0x8B1AA4117DC3DbbCAa840706B3a602868C6e2688",
	EligibilityProofLib: "0xF956740D6c07692F17dD2f385c30E08393D150B2",
	VaultTimelockLib: "0x0401FA118D8a079049a92fFd69213Ddd6CfCE14E",
	VaultRegistrationLib: "0x86aE232B5947FA059274A6e905416a9b1DC48CD9",
	VaultClaimLib: "0x2A94f5d0BfCCDe158C4d750f0022cCC019c82176",
	VaultReclaimLib: "0xFe43a36BDf0D2666F3f4155fE6C3044bCbce73A1",
	VaultChallengeLib: "0x7CB5ae900F8596B75F991ba4876FE2D08D76E081",
	HonkVerifierEncrypted: "0xB218000Cc16535e837516441878e223BEc86C9f0",
	HonkVerifierEncryptedVkFingerprint: "6e53573ea8cfe5d49db845de3889cf44ede5375462e04af982f0d33b13146bbb",
	AutomationReceiver: "0x95222329287039570BD4814633813838F40f0C97"
};
var hardhat = {
	AnonymousPatientRegistry: "0x5FbDB2315678afecb367f032d93F642f64180aa3",
	SponsorRegistry: "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512",
	TrialManager: "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0",
	ConsentManager: "0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9",
	DataAccessLog: "0xDc64a140Aa3E981100a9becA4E685f962f0cF6C9",
	MedVaultRegistry: "0x610178dA211FEF7D417bC0e6FeD39F05609AD788",
	EligibilityEngine: "0x5FC8d32690cc91D4c39d9d3abcBD16989F875707",
	SponsorIncentiveVault: "0x0165878A594ca255338adfa4d48449f69242Eb8F",
	TrialMilestoneManager: "0xa513E6E4b8f2a923D98304ec87F64353C4D5C853",
	MedVaultAutomation: "0x2279B7A0a67DB372996a5FaB50D91eAA73d2eBe6",
	ConfidentialETH: "0x883c1Ae19DD2de5E8cDD1E773bf5332D1d0609e1",
	Semaphore: "0x8A1fd199516489B0Fb7153EB5f075cDAC83c693D",
	PatientDocumentStore: "0x0000000000000000000000000000000000000000"
};
var addresses = {
	arbitrum: arbitrum,
	sepolia: sepolia,
	hardhat: hardhat
};

type ContractName = "AnonymousPatientRegistry" | "TrialManager" | "ConsentManager" | "EligibilityEngine" | "ConfidentialETH" | "SponsorIncentiveVault" | "DataAccessLog" | "TrialMilestoneManager" | "SponsorRegistry" | "MedVaultAutomation" | "StakingManager" | "MedVaultRegistry" | "EncryptedScoreLeaderboard" | "HonkVerifier" | "HonkVerifierEncrypted";

declare const getContractAddresses: (network?: string) => Record<string, string>;
declare const resolveNetworkKey: (chainId?: bigint | number) => "sepolia" | "hardhat";
declare const getContract: (contractName: ContractName, signerOrProvider: ethers.Signer | ethers.Provider, networkOrChainId?: string | bigint | number) => ethers.Contract;
declare const getTrialManager: (signer: ethers.Signer | ethers.Provider, chainId?: bigint | number) => ethers.Contract;
declare const getSponsorIncentiveVault: (signer: ethers.Signer | ethers.Provider, chainId?: bigint | number) => ethers.Contract;
declare const getTrialMilestoneManager: (signer: ethers.Signer | ethers.Provider, chainId?: bigint | number) => ethers.Contract;
declare const getEligibilityEngine: (signer: ethers.Signer | ethers.Provider, chainId?: bigint | number) => ethers.Contract;
declare const getSponsorRegistry: (signer: ethers.Signer | ethers.Provider, chainId?: bigint | number) => ethers.Contract;
declare const getDataAccessLog: (signer: ethers.Signer | ethers.Provider, chainId?: bigint | number) => ethers.Contract;
declare const getMedVaultAutomation: (signer: ethers.Signer | ethers.Provider, chainId?: bigint | number) => ethers.Contract;

/** Canonical protocol contract catalog (sync with src/lib/protocolContracts.ts). */
type ContractAccent = "emerald" | "blue" | "purple" | "amber" | "teal" | "rose" | "violet";
interface ProtocolContractEntry {
    id: string;
    name: string;
    accent: ContractAccent;
    role: string;
    summary: string;
    keyFunctions: string[];
    related?: string[];
    quirks?: string[];
}
declare const PROTOCOL_CONTRACTS: ProtocolContractEntry[];
/** Legacy entry points that hard-revert — do not call from new integrations. */
declare const DEPRECATED_CONTRACT_FUNCTIONS: {
    contract: string;
    fn: string;
    replacement: string;
}[];

/** Allowlisted GraphQL operations for MCP (name -> query document). */
declare const SUBGRAPH_QUERIES: Record<string, string>;
declare const ALLOWED_SUBGRAPH_QUERY_NAMES: string[];
declare function postSubgraph<T = unknown>(subgraphUrl: string, queryName: string, variables?: Record<string, unknown>): Promise<T>;

type ParticipantCreditFailure = {
    trialId: bigint;
    milestoneIndex: bigint;
    participant: string;
    reason: string;
};
/** Decode Solidity revert bytes from ParticipantCreditFailed.reason. */
declare function decodeCreditFailureReason(reason: string): string;
/** Parse ParticipantCreditFailed events emitted during a vault distribution transaction. */
declare function parseParticipantCreditFailures(receipt: ethers.TransactionReceipt, vaultAddress: string): ParticipantCreditFailure[];

declare function fundTrialPool(signer: ethers.Signer, trialId: string, amountEth: string): Promise<string>;
/** Sponsor may publish trial-level encrypted pool size echo (non-sensitive aggregate). */
declare function publishEncryptedPoolSize(signer: ethers.Signer, trialId: string): Promise<void>;
declare function setTrialMilestones(signer: ethers.Signer, trialId: string, milestones: {
    name: string;
    weight: number;
    deadline: number;
}[]): Promise<void>;
declare function updateTrialApplicationStatus(signer: ethers.Signer, trialId: string, patientAddress: string, newStatus: number, decisionMessage: string): Promise<void>;
declare function distributePartialMilestone(signer: ethers.Signer, trialId: string, milestoneIndex: number): Promise<{
    txHash: string;
    creditFailures: ParticipantCreditFailure[];
}>;
type RegisterAnonymousParticipantOptions = {
    /**
     * Semaphore identity secret scalar (`identity.secretScalar`).
     * Required when the connected signer is not the decrypt permit holder — routes via
     * `registerAnonymousParticipantFor` (gasless EIP-712).
     */
    identitySecret?: bigint | string;
};
declare function registerAnonymousParticipantByNullifier(signer: ethers.Signer, trialId: string, nullifier: bigint, options?: RegisterAnonymousParticipantOptions): Promise<void>;
declare function reclaimUndistributedPool(signer: ethers.Signer, trialId: string): Promise<void>;
declare function reclaimAbandonedToOwnerPool(signer: ethers.Signer, trialId: string): Promise<void>;
declare function claimReclaimedPool(signer: ethers.Signer, trialId: string): Promise<void>;
type TrialPoolReclaimStatus = {
    poolFunded: boolean;
    participantCount: number;
    screeningDistributed: boolean;
    reclaimFinalized: boolean;
    trialEnded: boolean;
    gracePeriodElapsed: boolean;
    sponsorVerified: boolean;
    /** Coarse hint without sponsor authorization */
    canReclaimHint: boolean;
    sponsorAuthorized: boolean;
    vaultOwnerAuthorized: boolean;
    canAbandonedReclaim: boolean;
    trialSponsor: string | null;
    /** Sponsor-only; null when unauthorized */
    totalDepositedWei: string | null;
    totalFunded: string | null;
    canReclaim: boolean | null;
    reclaimableWei: string | null;
    reclaimableEth: string | null;
    pendingReclaimWei: string | null;
    pendingReclaimEth: string | null;
    pendingReclaimRecipient: string | null;
    amountsRestrictedReason: string | null;
    privacyNote: string;
};
declare function getTrialPoolReclaimStatus(signerOrProvider: ethers.Signer | ethers.Provider, trialId: string, trialEndTimeSec?: string | number | null): Promise<TrialPoolReclaimStatus>;
declare function deactivateTrial(signer: ethers.Signer, trialId: string): Promise<void>;

declare const VAULT_EIP712_DOMAIN: {
    readonly name: "MedVault SponsorIncentiveVault";
    readonly version: "1";
};
declare function deriveEphemeralWallet(identitySecret: bigint | string): ethers.Wallet;
declare function deriveEphemeralAddress(identitySecret: bigint | string): Promise<string>;
declare function signRegisterAuthorization(identitySecret: bigint | string, chainId: bigint, vaultAddress: string, params: {
    trialId: bigint;
    nullifier: bigint;
    permitHolder: string;
    nonce: bigint;
    deadline: bigint;
}): Promise<string>;

interface SponsorVerificationResult {
    address: string;
    isVerified: boolean;
    isAdmin: boolean;
    sponsorName: string | null;
}
declare function getSponsorVerification(provider: ethers.Provider, sponsorAddress: string, sponsorOpenAccess?: boolean): Promise<SponsorVerificationResult>;
declare function assertSponsorCanWrite(signer: ethers.Signer, sponsorOpenAccess?: boolean): Promise<SponsorVerificationResult>;

interface CreateTrialParams {
    name: string;
    phase: string;
    location: string;
    compensation: string;
    minAge: number;
    maxAge: number;
    requiresDiabetes: boolean;
    minHb: number;
    genderRequirement: number;
    minHeight: number;
    maxWeight: number;
    requiresNonSmoker: boolean;
    requiresNormalBP: boolean;
    durationSeconds: number;
    milestones?: {
        name: string;
        weight: number;
        deadlineOffsetSec: number;
    }[];
    fundingAmountEth?: string;
}
interface CreateTrialEncryptedOptions {
    /** JSON-RPC URL for Zama FHE encrypt (defaults to SEPOLIA_RPC_URL / MEDVAULT_RPC_URL). */
    rpcUrl?: string;
}
interface CreateTrialResult {
    trialId: string;
    txHashes: string[];
}
declare function computeMilestoneDeadlines(milestones: {
    deadlineOffsetSec: number;
}[], trialDurationSeconds: number): number[];
/**
 * @deprecated Hardhat-only (chainid 31337). Use {@link createTrialEncrypted} on Sepolia/mainnet.
 */
declare function createTrialOnChainPlaintext(signer: ethers.Signer, params: CreateTrialParams): Promise<CreateTrialResult>;
/**
 * Create a trial with FHE-encrypted eligibility criteria (production / Sepolia path).
 */
declare function createTrialEncrypted(signer: ethers.Signer, params: CreateTrialParams, options?: CreateTrialEncryptedOptions): Promise<CreateTrialResult>;
/**
 * @deprecated Use {@link createTrialEncrypted} on production networks.
 */
declare const createTrialOnChain: typeof createTrialEncrypted;

interface SponsorCriteriaValues {
    minAge: number;
    maxAge: number;
    requiresDiabetes: boolean;
    minHb: number;
    genderRequirement: number;
    minHeight: number;
    maxWeight: number;
    requiresNonSmoker: boolean;
    requiresNormalBP: boolean;
}
interface EncryptedSponsorCriteria {
    minAge: unknown;
    maxAge: unknown;
    requiresDiabetes: unknown;
    minHb: unknown;
    genderRequirement: unknown;
    minHeight: unknown;
    maxWeight: unknown;
    requiresNonSmoker: unknown;
    requiresNormalBP: unknown;
    inputProof: string;
}
declare function buildSponsorCriteriaInputs(rpcUrl: string, trialManagerAddress: string, sponsorAddress: string, criteria: SponsorCriteriaValues): Promise<EncryptedSponsorCriteria>;

interface AuditLogEntry {
    id: string;
    actionType: string;
    trialId: string;
    patientHash: string;
    timestamp: string;
    performer: string;
    transactionHash?: string;
    source?: "chain" | "subgraph";
}
declare const AUDIT_ACTION_TYPES: readonly ["PROFILE_SUBMISSION", "CONSENT_GRANTED", "ELIGIBILITY_CHECKED", "APPLICATION_STATUS_CHANGED", "MILESTONE_COMPLETED", "REWARDS_DISTRIBUTED", "PARTICIPANT_JOINED_POOL"];
declare function actionTypeFromIndex(action: unknown): string;
declare function fetchAuditLogsFromChain(provider: Provider, trialIdSet: Set<string>): Promise<AuditLogEntry[]>;

interface WiringCheckResult {
    network: string;
    addresses: Record<string, string>;
    vault: {
        owner: string;
        milestoneManager: string;
        automationContract: string;
    };
    automation: {
        vault: string;
        chainlinkForwarder: string;
        firstActiveTrialId: string | null;
    };
    milestoneManagerVault: string;
    trialManagerAutomation: string;
}
declare function checkWiring(provider: Provider, networkKey?: string): Promise<WiringCheckResult>;

declare function friendlyTrialManagerRevert(err: unknown): string | null;
declare function normalizeTxError(err: unknown): string;

export { ALLOWED_SUBGRAPH_QUERY_NAMES, AUDIT_ACTION_TYPES, type AuditLogEntry, type ContractAccent, type ContractName, type CreateTrialEncryptedOptions, type CreateTrialParams, type CreateTrialResult, DEFAULT_RPC_URL, DEPRECATED_CONTRACT_FUNCTIONS, ETHEREUM_SEPOLIA_CHAIN_ID, type EncryptedSponsorCriteria, type MedVaultConfig, type NetworkKey, PROTOCOL_CONTRACTS, type ParticipantCreditFailure, type ProtocolContractEntry, type RegisterAnonymousParticipantOptions, SUBGRAPH_QUERIES, type SponsorCriteriaValues, type SponsorVerificationResult, type TrialPoolReclaimStatus, VAULT_EIP712_DOMAIN, type WiringCheckResult, actionTypeFromIndex, addresses, assertSponsorCanWrite, buildSponsorCriteriaInputs, checkWiring, claimReclaimedPool, computeMilestoneDeadlines, createTrialEncrypted, createTrialOnChain, createTrialOnChainPlaintext, deactivateTrial, decodeCreditFailureReason, deriveEphemeralAddress, deriveEphemeralWallet, distributePartialMilestone, fetchAuditLogsFromChain, friendlyTrialManagerRevert, fundTrialPool, getContract, getContractAddresses, getDataAccessLog, getEligibilityEngine, getMedVaultAutomation, getSponsorIncentiveVault, getSponsorRegistry, getSponsorVerification, getTrialManager, getTrialMilestoneManager, getTrialPoolReclaimStatus, loadConfigFromEnv, normalizeTxError, parseParticipantCreditFailures, postSubgraph, publishEncryptedPoolSize, reclaimAbandonedToOwnerPool, reclaimUndistributedPool, registerAnonymousParticipantByNullifier, resolveNetworkKey, setTrialMilestones, signRegisterAuthorization, updateTrialApplicationStatus };
