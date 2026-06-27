"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { interviewSchema, InterviewSchema } from "@/lib/validations";

import {
  CLOUD_OPTIONS,
  CICD_OPTIONS,
  IAC_OPTIONS,
  CONTAINER_OPTIONS,
  MONITORING_OPTIONS,
  TARGET_ROLES,
  INTERVIEW_GOALS,
  INTERVIEW_MODES,
  DIFFICULTY_OPTIONS,
  DURATION_OPTIONS,
} from "@/lib/constants";

import MultiSelect from "./MultiSelect";
import FormSelect from "./FormSelect";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function InterviewForm() {
  const {
    control,
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm<InterviewSchema>({
    resolver: zodResolver(interviewSchema),
    defaultValues: {
      targetRole: "",
      experience: 0,

      cloud: [],
      cicd: [],
      iac: [],
      containers: [],
      monitoring: [],

      projects: "",
      strongestArea: "",
      weakestArea: "",

      interviewGoal: "",
      interviewMode: "",
      difficulty: "",
      duration: "",
    },
  });

  const projects = watch("projects");

  const projectWords =
    projects?.trim() === "" ? 0 : projects?.trim().split(/\s+/).length;

  const onSubmit = (data: InterviewSchema) => {
    console.log(data);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Card className="border-zinc-800 bg-[#161B22] text-white">
        <CardHeader>
          <CardTitle className="text-3xl">Configure Your Interview</CardTitle>

          <CardDescription>
            Customize your DevOps mock interview experience.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
            {/* Basic Information */}

            <section className="space-y-6">
              <h2 className="text-lg font-semibold">Basic Information</h2>

              <div className="grid gap-6 md:grid-cols-2">
                <FormSelect
                  name="targetRole"
                  label="Target Role"
                  control={control}
                  options={TARGET_ROLES}
                />

                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Experience (Years)
                  </label>

                  <Input
                    type="number"
                    placeholder="3"
                    {...register("experience")}
                  />

                  {errors.experience && (
                    <p className="text-sm text-red-500">
                      {errors.experience.message}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* Technology Stack */}

            <section className="space-y-8">
              <h2 className="text-lg font-semibold">Technology Stack</h2>

              <Controller
                name="cloud"
                control={control}
                render={({ field }) => (
                  <MultiSelect
                    label="Cloud"
                    options={CLOUD_OPTIONS}
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />

              <Controller
                name="cicd"
                control={control}
                render={({ field }) => (
                  <MultiSelect
                    label="CI/CD"
                    options={CICD_OPTIONS}
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />

              <Controller
                name="iac"
                control={control}
                render={({ field }) => (
                  <MultiSelect
                    label="IaC"
                    options={IAC_OPTIONS}
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />

              <Controller
                name="containers"
                control={control}
                render={({ field }) => (
                  <MultiSelect
                    label="Containers"
                    options={CONTAINER_OPTIONS}
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />

              <Controller
                name="monitoring"
                control={control}
                render={({ field }) => (
                  <MultiSelect
                    label="Monitoring"
                    options={MONITORING_OPTIONS}
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
            </section>

            {/* Experience Information */}

            <section className="space-y-6">
              <h2 className="text-lg font-semibold">Experience Information</h2>

              <div className="space-y-2">
                <label className="text-sm font-medium">Projects</label>

                <Textarea
                  rows={5}
                  placeholder="1. Autoheal Bash Script"
                  {...register("projects")}
                />

                <p className="text-right text-xs text-zinc-500">
                  {projectWords}/250 words
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Strongest Area</label>

                  <Input placeholder="Linux" {...register("strongestArea")} />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Weakest Area</label>

                  <Input
                    placeholder="Kubernetes"
                    {...register("weakestArea")}
                  />
                </div>
              </div>
            </section>

            {/* Interview Preferences */}

            <section className="space-y-6">
              <h2 className="text-lg font-semibold">Interview Preferences</h2>

              <div className="grid gap-6 md:grid-cols-2">
                <FormSelect
                  name="interviewGoal"
                  label="Interview Goal"
                  control={control}
                  options={INTERVIEW_GOALS}
                />

                <FormSelect
                  name="interviewMode"
                  label="Interview Mode"
                  control={control}
                  options={INTERVIEW_MODES}
                />

                <FormSelect
                  name="difficulty"
                  label="Difficulty"
                  control={control}
                  options={DIFFICULTY_OPTIONS}
                />

                <FormSelect
                  name="duration"
                  label="Interview Duration"
                  control={control}
                  options={DURATION_OPTIONS}
                />
              </div>
            </section>

            <Button
              type="submit"
              disabled={!isValid}
              className={`h-12 w-full font-semibold transition-all duration-300 ${
                isValid
                  ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-900/30"
                  : "bg-zinc-900 text-zinc-500 border border-zinc-800"
              }`}
            >
              Start Interview
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
