import { useMemo, useState } from "react";
import { InfoCallout, LinkCard } from "../../components/common/primitives";
import { PageHeader } from "../../components/common/page-header";
import { fromMetres, toMetres } from "../cardio/calculations";
import { fromGrams, toGrams } from "../workout-tracker/domain";
import {
  calculateSymmetricPlateLoad,
  type PlateUnit,
} from "./plate-calculator";

type HubLink = {
  title: string;
  description: string;
  href: string;
  icon: "book" | "chart" | "dumbbell" | "leaf" | "moon" | "tools" | "target";
};

function HubSection({
  title,
  description,
  links,
}: {
  title: string;
  description: string;
  links: readonly HubLink[];
}) {
  const id = `hub-${title.toLowerCase().replaceAll(" ", "-")}`;
  return (
    <section className="hub-section" aria-labelledby={id}>
      <div className="section-heading">
        <div>
          <h2 id={id}>{title}</h2>
          <p>{description}</p>
        </div>
      </div>
      <div className="module-directory">
        {links.map((link) => (
          <LinkCard key={link.href} {...link} />
        ))}
      </div>
    </section>
  );
}

const trainingLibrary: readonly HubLink[] = [
  {
    title: "Muscle library",
    description: "Explore anatomy and follow a muscle into related movements.",
    href: "/muscles",
    icon: "target",
  },
  {
    title: "Exercise library",
    description: "Find reviewed movement guides, cues and demonstrations.",
    href: "/exercises",
    icon: "dumbbell",
  },
  {
    title: "Workout science",
    description: "Read the evidence and limits behind training decisions.",
    href: "/learn/workout-science",
    icon: "book",
  },
];

const trainingPlans: readonly HubLink[] = [
  {
    title: "Personal workout plans",
    description:
      "Build, edit and save your own A/B session plan on this device.",
    href: "/workout/plans",
    icon: "dumbbell",
  },
  {
    title: "Workout programs",
    description:
      "Browse published schedules and choose one that fits your context.",
    href: "/programs",
    icon: "book",
  },
  {
    title: "Program finder",
    description: "Filter the available training programs and compare options.",
    href: "/programs/finder",
    icon: "target",
  },
];

const trainingSessions: readonly HubLink[] = [
  {
    title: "Workout workspace",
    description: "Start or resume a session, log sets and use its rest timer.",
    href: "/workout",
    icon: "dumbbell",
  },
  {
    title: "Workout history",
    description: "Review completed sessions saved in this browser.",
    href: "/workout/history",
    icon: "chart",
  },
  {
    title: "Warm-up routines",
    description: "Open the reviewed movement-preparation library.",
    href: "/warm-ups",
    icon: "moon",
  },
  {
    title: "Mobility routines",
    description: "Browse routines and open their optional session controls.",
    href: "/mobility",
    icon: "target",
  },
  {
    title: "Cardio and conditioning",
    description: "Explore training methods, plans, sessions and intervals.",
    href: "/cardio",
    icon: "chart",
  },
];

export function TrainHub() {
  return (
    <div className="page">
      <PageHeader
        title="Train"
        eyebrow="KNOWLEDGE TO PRACTICE"
        description="Move from anatomy and exercise guides to a personal plan, a logged session and your local history."
      />
      <HubSection
        title="Learn a movement"
        description="Start with a muscle or exercise, then follow its reviewed movement guide."
        links={trainingLibrary}
      />
      <HubSection
        title="Plan your training"
        description="Use an existing program or make a personal plan from exercises you choose."
        links={trainingPlans}
      />
      <HubSection
        title="Train and review"
        description="Sessions, set records, timers and workout history use the existing device-local tracker."
        links={trainingSessions}
      />
    </div>
  );
}

const foodKnowledge: readonly HubLink[] = [
  {
    title: "Food encyclopedia",
    description:
      "Browse foods with explicit preparation states and source values.",
    href: "/foods",
    icon: "leaf",
  },
  {
    title: "Nutrients",
    description:
      "Explore nutrient definitions, food sources and reference limits.",
    href: "/nutrients",
    icon: "book",
  },
  {
    title: "Compare food profiles",
    description: "Compare source-backed profiles on the same serving basis.",
    href: "/foods/compare",
    icon: "chart",
  },
];

const foodPlanning: readonly HubLink[] = [
  {
    title: "Diet planning",
    description: "Open transparent energy, goal and macro planning tools.",
    href: "/diet-planning",
    icon: "target",
  },
  {
    title: "Meal plans and grocery lists",
    description:
      "Create a local plan and generate its list without re-entering ingredients.",
    href: "/meal-plans",
    icon: "leaf",
  },
  {
    title: "Recipes and meal templates",
    description: "Browse recipes and source-reviewed meal-prep collections.",
    href: "/recipes",
    icon: "book",
  },
  {
    title: "Meal-plan templates",
    description:
      "Start with a source-reviewed collection and edit a local copy.",
    href: "/meal-plans/templates",
    icon: "book",
  },
];

const foodRecords: readonly HubLink[] = [
  {
    title: "Nutrition diary",
    description: "Add food or fluids and review the day using local snapshots.",
    href: "/nutrition",
    icon: "chart",
  },
  {
    title: "Add food or fluid",
    description: "Record an exact food amount or a hydration entry.",
    href: "/nutrition/add",
    icon: "leaf",
  },
  {
    title: "Nutrition history",
    description: "Review saved diary days on this device.",
    href: "/nutrition/history",
    icon: "chart",
  },
];

export function EatHub() {
  return (
    <div className="page">
      <PageHeader
        title="Eat"
        eyebrow="FOOD, PLANNING AND RECORDS"
        description="Explore source-backed food information, plan meals, make grocery lists and optionally keep a local food and fluid diary."
      />
      <HubSection
        title="Explore food"
        description="Food identities and preparation states stay explicit; missing source values are not treated as zero."
        links={foodKnowledge}
      />
      <HubSection
        title="Plan meals"
        description="Use the existing planners and recipe tools; saved plans remain in this browser."
        links={foodPlanning}
      />
      <HubSection
        title="Log food and fluids"
        description="Tracking is optional. Diary entries use the app’s existing storage and snapshot rules."
        links={foodRecords}
      />
    </div>
  );
}

const trackToday: readonly HubLink[] = [
  {
    title: "Workout workspace",
    description: "Start or resume a workout and use its set and rest timers.",
    href: "/workout",
    icon: "dumbbell",
  },
  {
    title: "Nutrition diary",
    description: "Record food or fluid with its source snapshot.",
    href: "/nutrition",
    icon: "leaf",
  },
  {
    title: "Sleep diary",
    description: "Optionally record sleep observations on this device.",
    href: "/sleep/log",
    icon: "moon",
  },
  {
    title: "Recovery check-in",
    description:
      "Record your chosen recovery observations without a diagnosis.",
    href: "/recovery/check-in",
    icon: "chart",
  },
];

const trackHistory: readonly HubLink[] = [
  {
    title: "Workout history",
    description: "Review completed training sessions.",
    href: "/workout/history",
    icon: "dumbbell",
  },
  {
    title: "Nutrition history",
    description: "Review nutrition diary days and their known values.",
    href: "/nutrition/history",
    icon: "leaf",
  },
  {
    title: "Sleep history",
    description: "Review the sleep records you chose to keep.",
    href: "/sleep/history",
    icon: "moon",
  },
  {
    title: "Recovery and mobility history",
    description: "Review recovery check-ins saved in this browser.",
    href: "/recovery/history",
    icon: "chart",
  },
  {
    title: "Mobility history",
    description: "Review completed local mobility routine sessions.",
    href: "/mobility/history",
    icon: "moon",
  },
];

const trackProgress: readonly HubLink[] = [
  {
    title: "Progress dashboard",
    description:
      "Open source-labelled trends from the records you choose to keep.",
    href: "/progress",
    icon: "chart",
  },
  {
    title: "Measurements and goals",
    description: "Manage optional body measurements and personal goals.",
    href: "/progress/measurements",
    icon: "target",
  },
  {
    title: "Progress photos",
    description: "Store and manage private image records in this browser.",
    href: "/progress/photos",
    icon: "tools",
  },
  {
    title: "Analytics",
    description: "Open workout, nutrition, recovery and cardio summaries.",
    href: "/analytics",
    icon: "chart",
  },
];

export function TrackHub() {
  return (
    <div className="page">
      <PageHeader
        title="Track"
        eyebrow="YOUR OPTIONAL LOCAL SPACE"
        description="Keep only the records that help you. Workout, nutrition, sleep, recovery, measurements, photos and goals stay in this browser profile."
      />
      <InfoCallout title="You choose what to record">
        Personal entries are optional and device-local. Use the existing history
        pages and backup tools; this hub does not create a second tracking
        system.
      </InfoCallout>
      <HubSection
        title="Record an observation"
        description="Open the existing workspace for the kind of record you want to keep."
        links={trackToday}
      />
      <HubSection
        title="Review history"
        description="Each history page uses the records and filters from its existing module."
        links={trackHistory}
      />
      <HubSection
        title="Review progress"
        description="Trends appear only when enough compatible records are available."
        links={trackProgress}
      />
    </div>
  );
}

const toolLinks: readonly HubLink[] = [
  {
    title: "Energy and macro planners",
    description:
      "Use the existing adult planning methods with their scope and uncertainty notes.",
    href: "/diet-planning",
    icon: "leaf",
  },
  {
    title: "Pace calculator",
    description:
      "Convert elapsed time and measured distance to pace and speed.",
    href: "/cardio/calculators/pace",
    icon: "chart",
  },
  {
    title: "Intensity methods",
    description:
      "Review the available intensity methods and their limitations.",
    href: "/cardio/calculators/intensity",
    icon: "target",
  },
  {
    title: "Workout timer",
    description:
      "Use the saved rest timer and elapsed timer in a workout session.",
    href: "/workout",
    icon: "dumbbell",
  },
  {
    title: "Cardio intervals",
    description:
      "Open the interval planner and its timestamp-based session timer.",
    href: "/cardio",
    icon: "moon",
  },
  {
    title: "Compare saved items",
    description:
      "Compare compatible items without mixing different units or populations.",
    href: "/compare",
    icon: "chart",
  },
  {
    title: "Compare programs",
    description: "Inspect available program schedules side by side.",
    href: "/programs/compare",
    icon: "book",
  },
];

type MassUnit = "kg" | "lb";
type DistanceUnit = "km" | "mile";

function convertedMass(value: number, from: MassUnit, to: MassUnit) {
  const grams = toGrams(value, from);
  return fromGrams(grams, to);
}

function convertedDistance(
  value: number,
  from: DistanceUnit,
  to: DistanceUnit,
) {
  const metres = toMetres(value, from);
  return fromMetres(metres, to);
}

function UnitConverter() {
  const [massValue, setMassValue] = useState("70");
  const [massFrom, setMassFrom] = useState<MassUnit>("kg");
  const [massTo, setMassTo] = useState<MassUnit>("lb");
  const [distanceValue, setDistanceValue] = useState("5");
  const [distanceFrom, setDistanceFrom] = useState<DistanceUnit>("km");
  const [distanceTo, setDistanceTo] = useState<DistanceUnit>("mile");
  const convertedMassValue = useMemo(() => {
    const value = Number(massValue);
    return massValue.trim() && Number.isFinite(value) && value >= 0
      ? convertedMass(value, massFrom, massTo).toLocaleString("en", {
          maximumFractionDigits: 3,
        })
      : null;
  }, [massFrom, massTo, massValue]);
  const convertedDistanceValue = useMemo(() => {
    const value = Number(distanceValue);
    return distanceValue.trim() && Number.isFinite(value) && value >= 0
      ? convertedDistance(value, distanceFrom, distanceTo).toLocaleString(
          "en",
          { maximumFractionDigits: 3 },
        )
      : null;
  }, [distanceFrom, distanceTo, distanceValue]);

  return (
    <section className="settings-card" aria-labelledby="unit-converter-title">
      <h2 id="unit-converter-title">Unit converter</h2>
      <p>
        Exact mass and distance conversions reuse the same conversion methods as
        workout and cardio records. They do not convert volume to food mass.
      </p>
      <div className="unit-converter-grid">
        <div>
          <label className="recovery-field" htmlFor="mass-value">
            Mass
            <input
              id="mass-value"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={massValue}
              onChange={(event) => setMassValue(event.target.value)}
            />
          </label>
          <div className="unit-converter-controls">
            <label className="recovery-field" htmlFor="mass-from">
              From
              <select
                id="mass-from"
                value={massFrom}
                onChange={(event) =>
                  setMassFrom(event.target.value as MassUnit)
                }
              >
                <option value="kg">kg</option>
                <option value="lb">lb</option>
              </select>
            </label>
            <label className="recovery-field" htmlFor="mass-to">
              To
              <select
                id="mass-to"
                value={massTo}
                onChange={(event) => setMassTo(event.target.value as MassUnit)}
              >
                <option value="kg">kg</option>
                <option value="lb">lb</option>
              </select>
            </label>
          </div>
          <p className="tool-result" role="status" aria-live="polite">
            {convertedMassValue === null
              ? "Enter a nonnegative mass."
              : `${convertedMassValue} ${massTo}`}
          </p>
        </div>
        <div>
          <label className="recovery-field" htmlFor="distance-value">
            Distance
            <input
              id="distance-value"
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={distanceValue}
              onChange={(event) => setDistanceValue(event.target.value)}
            />
          </label>
          <div className="unit-converter-controls">
            <label className="recovery-field" htmlFor="distance-from">
              From
              <select
                id="distance-from"
                value={distanceFrom}
                onChange={(event) =>
                  setDistanceFrom(event.target.value as DistanceUnit)
                }
              >
                <option value="km">km</option>
                <option value="mile">mile</option>
              </select>
            </label>
            <label className="recovery-field" htmlFor="distance-to">
              To
              <select
                id="distance-to"
                value={distanceTo}
                onChange={(event) =>
                  setDistanceTo(event.target.value as DistanceUnit)
                }
              >
                <option value="km">km</option>
                <option value="mile">mile</option>
              </select>
            </label>
          </div>
          <p className="tool-result" role="status" aria-live="polite">
            {convertedDistanceValue === null
              ? "Enter a nonnegative distance."
              : `${convertedDistanceValue} ${distanceTo}`}
          </p>
        </div>
      </div>
    </section>
  );
}

function PlateCalculator() {
  const [unit, setUnit] = useState<PlateUnit>("kg");
  const [target, setTarget] = useState("100");
  const [bar, setBar] = useState("20");
  const [selected, setSelected] = useState<readonly number[]>([
    25, 20, 15, 10, 5, 2.5, 1.25,
  ]);
  const options =
    unit === "kg" ? [25, 20, 15, 10, 5, 2.5, 1.25] : [45, 35, 25, 10, 5, 2.5];
  const targetValue = Number(target);
  const barValue = Number(bar);
  const result = useMemo(() => {
    if (
      !target.trim() ||
      !bar.trim() ||
      !Number.isFinite(targetValue) ||
      !Number.isFinite(barValue) ||
      targetValue <= 0 ||
      barValue <= 0 ||
      targetValue > 1000 ||
      barValue > 1000 ||
      targetValue < barValue
    )
      return null;
    return calculateSymmetricPlateLoad(targetValue, barValue, selected);
  }, [bar, barValue, selected, target, targetValue]);

  return (
    <section className="settings-card" aria-labelledby="plate-calculator-title">
      <h2 id="plate-calculator-title">Plate calculator</h2>
      <p>
        Calculates the heaviest symmetric load at or below the target using the
        plate sizes you select. Defaults are examples; edit them to match your
        bar and rack.
      </p>
      <div className="plate-calculator-fields">
        <label className="recovery-field" htmlFor="plate-unit">
          Units
          <select
            id="plate-unit"
            value={unit}
            onChange={(event) => {
              const next = event.target.value as PlateUnit;
              setUnit(next);
              setTarget(next === "kg" ? "100" : "225");
              setBar(next === "kg" ? "20" : "45");
              setSelected(
                next === "kg"
                  ? [25, 20, 15, 10, 5, 2.5, 1.25]
                  : [45, 35, 25, 10, 5, 2.5],
              );
            }}
          >
            <option value="kg">kg</option>
            <option value="lb">lb</option>
          </select>
        </label>
        <label className="recovery-field" htmlFor="plate-target">
          Target total ({unit})
          <input
            id="plate-target"
            type="number"
            min="1"
            max="1000"
            step="0.001"
            inputMode="decimal"
            value={target}
            onChange={(event) => setTarget(event.target.value)}
          />
        </label>
        <label className="recovery-field" htmlFor="plate-bar">
          Bar weight ({unit})
          <input
            id="plate-bar"
            type="number"
            min="1"
            max="1000"
            step="0.001"
            inputMode="decimal"
            value={bar}
            onChange={(event) => setBar(event.target.value)}
          />
        </label>
      </div>
      <fieldset className="unit-options plate-options">
        <legend>Available plates on each side</legend>
        <p>
          Assumes enough pairs of each selected size; collars are not included.
        </p>
        {options.map((weight) => (
          <label key={weight}>
            <input
              type="checkbox"
              checked={selected.includes(weight)}
              onChange={(event) =>
                setSelected(
                  event.target.checked
                    ? [...selected, weight]
                    : selected.filter((value) => value !== weight),
                )
              }
            />
            <span>
              {weight} {unit}
            </span>
          </label>
        ))}
      </fieldset>
      {!result ? (
        <p role="alert">
          Enter valid {unit} weights to 0.001 increments. The target must be at
          least the bar weight and no more than 1,000 {unit}.
        </p>
      ) : (
        <div className="tool-result" role="status" aria-live="polite">
          <strong>
            Load{" "}
            {result.loadedTotal.toLocaleString("en", {
              maximumFractionDigits: 3,
            })}{" "}
            {unit} total
          </strong>
          <p>
            {result.platesPerSide.length
              ? `Each side: ${result.platesPerSide
                  .map(
                    ({ weight, count }) =>
                      `${weight} ${unit}${count > 1 ? ` × ${count}` : ""}`,
                  )
                  .join(" + ")}`
              : "No plates selected; the bar is the only load."}
          </p>
          {result.loadedTotal < targetValue && (
            <p>
              Exact target unavailable with these plates; the result stays at or
              below your target.
            </p>
          )}
        </div>
      )}
    </section>
  );
}

export function ToolsHub() {
  return (
    <div className="page tools-page">
      <PageHeader
        title="Tools"
        eyebrow="CALCULATE, CONVERT AND COMPARE"
        description="Open the calculators and timers already used by the app, convert common training units, and compare compatible records."
      />
      <HubSection
        title="Calculators and timers"
        description="Each linked tool keeps its own documented method and safety boundaries."
        links={toolLinks}
      />
      <UnitConverter />
      <PlateCalculator />
      <InfoCallout title="Conversions preserve context">
        A mass conversion never guesses a food portion from volume. Comparison
        tools keep unlike units, populations and preparation states distinct.
      </InfoCallout>
    </div>
  );
}
