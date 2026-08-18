// Beast-System-3-Global/src/global-governance-orchestrator.ts

import { RuntimeSignal } from "../civicgraph/civicgraph-runtime";
import { LUCRBinding } from "../lucr/lucr-governance-binding";
import { EnforcementReport } from "../constitution/constitutional-enforcement";
import { MunicipalAction } from "../municipal/municipal-orchestrator";
import { ResolutionOutcome } from "../resolution/resolution-outcome";

export interface GlobalDirective {
  id: string;
  identityId: string;
  priority: number; // 0–1 global priority
  directive: string;
  createdAt: string;
  metadata: Record<string, unknown>;
}

export class GlobalGovernanceOrchestrator {
  public unify(
    runtime: RuntimeSignal,
    lucr: LUCRBinding,
    constitution: EnforcementReport,
    municipal: MunicipalAction,
    resolution: ResolutionOutcome
  ): GlobalDirective {
    const priority = this.computePriority(runtime, lucr, constitution, resolution);

    const directive = this.composeDirective(
      runtime.route,
      lucr.level,
      constitution.compliant,
      municipal.authorized
    );

    return {
      id: `global_${Date.now()}`,
      identityId: runtime.identityId,
      priority,
      directive,
      createdAt: new Date().toISOString(),
      metadata: {
        runtime,
        lucr,
        constitution,
        municipal,
        resolution,
      },
    };
  }

  private computePriority(
    runtime: RuntimeSignal,
    lucr: LUCRBinding,
    constitution: EnforcementReport,
    resolution: ResolutionOutcome
  ): number {
    let score = 0;

    score += runtime.adjustedWeight * 0.4;
    score += resolution.finalScore * 0.2;

    if (!constitution.compliant) score += 0.2;
    if (lucr.level === "CRITICAL_INTERVENTION") score += 0.2;

    return Math.min(1, score);
  }

  private composeDirective(
    route: string,
    lucrLevel: string,
    compliant: boolean,
    authorized: boolean
  ): string {
    const complianceText = compliant ? "constitutionally aligned" : "constitutionally challenged";
    const authText = authorized ? "authorized" : "unauthorized";

    return `Global directive: route=${route}, lucr=${lucrLevel}, ${complianceText}, ${authText}`;
  }

  public summarize(global: GlobalDirective): string {
    return `Global ${global.id}: priority=${global.priority.toFixed(
      2
    )}, directive=${global.directive}`;
  }
}

export function createGlobalGovernanceOrchestrator(): GlobalGovernanceOrchestrator {
  return new GlobalGovernanceOrchestrator();
}
