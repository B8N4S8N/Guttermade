export type PropertyAnswers = {
  propertyUse: string;
  stories: string;
  exteriorAccess: string;
  unusualHeight: boolean;
  guardsBlockService: boolean;
  safetyBlocksService: boolean;
};

export function propertyBlockers(answers: PropertyAnswers): string[] {
  const blockers: string[] = [];
  if (answers.propertyUse !== "residential") {
    blockers.push("Commercial buildings are outside this service.");
  }
  if (answers.stories === "more") {
    blockers.push("Buildings over two stories are outside this service.");
  }
  if (answers.exteriorAccess !== "yes") {
    blockers.push("The service needs exterior access.");
  }
  if (answers.unusualHeight) {
    blockers.push("Unusual building height is outside this service.");
  }
  if (answers.guardsBlockService) {
    blockers.push("Gutter guards that block cleaning are outside this service.");
  }
  if (answers.safetyBlocksService) {
    blockers.push("A reported safety concern keeps this property out of dispatch.");
  }
  return blockers;
}

export function declaredStories(stories: string): number | null {
  if (stories === "1") return 1;
  if (stories === "2") return 2;
  return null;
}
