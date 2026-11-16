import {
  Flame,
  Timer,
  CircleCheck,
  Terminal,
  Gauge,
  BadgeCheck,
} from "lucide-react";
import AuthFeatureCard from "./AuthFeatureCard";

const RightSideVisualSection = () => {
    return (
        <div className="lg:col-span-6 xl:col-span-7 flex flex-col items-center justify-center lg:pl-8">
              <div className="w-full max-w-xl flex flex-col items-center">
                {/* Code Editor Card */}
                <div className="w-full relative rounded-2xl bg-white p-4 sm:p-6 shadow-xl">
                  {/* Background Glow */}
                  <div className="absolute -inset-4 bg-gradient-to-tr from-[#e2dfff] to-[#e1e0ff] opacity-40 blur-2xl -z-10 rounded-full pointer-events-none" />

                  {/* Daily Streak Badge */}
                  <div className="absolute -top-5 -left-3 sm:-left-6 z-20 bg-white rounded-xl shadow-lg p-3 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#eaedff] flex items-center justify-center text-[#3525cd]">
                      <Flame size={24} />
                    </div>

                    <div className="pr-2">
                      <div className="text-[11px] text-[#464555]">
                        Daily Streak
                      </div>

                      <div className="font-bold text-base">
                        18 Days Active 🔥
                      </div>
                    </div>
                  </div>

                  {/* Editor Header */}
                  <div className="flex items-center justify-between pb-4 mb-3">
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-red-400" />
                      <span className="w-3 h-3 rounded-full bg-amber-400" />
                      <span className="w-3 h-3 rounded-full bg-emerald-600" />

                      <div className="ml-3 px-3 py-1 bg-[#f2f3ff] rounded text-xs font-mono flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#3525cd]" />
                        solution.py
                      </div>
                    </div>

                    <span className="hidden sm:flex text-[11px] text-[#464555] items-center gap-1">
                      <Timer size={14} />
                      O(n) time • O(n) space
                    </span>
                  </div>

                  {/* Code Editor Mock */}
                  <div className="bg-white rounded-lg p-3 sm:p-4 font-mono text-xs sm:text-[13px] leading-6 overflow-x-auto">
                    <div className="flex gap-5 min-w-[380px]">
                      {/* Line Numbers */}
                      <div className="text-[#c7c4d8] text-right select-none">
                        {Array.from({ length: 9 }, (_, i) => (
                          <div key={i}>{i + 1}</div>
                        ))}
                      </div>

                      {/* Code */}
                      <div className="flex-1">
                        <div>
                          <span className="text-[#3525cd] font-semibold">
                            def
                          </span>{" "}
                          <span className="text-[#4648d4] font-bold">
                            two_sum
                          </span>
                          (nums: list[int], target: int) -&gt; list[int]:
                        </div>

                        <div className="pl-4 text-[#464555]">seen = {"{}"}</div>

                        <div className="pl-4">
                          <span className="text-[#3525cd] font-semibold">
                            for
                          </span>{" "}
                          i, n{" "}
                          <span className="text-[#3525cd] font-semibold">
                            in
                          </span>{" "}
                          enumerate(nums):
                        </div>

                        <div className="pl-8 text-[#464555]">
                          diff = target - n
                        </div>

                        <div className="pl-8">
                          <span className="text-[#3525cd] font-semibold">
                            if
                          </span>{" "}
                          diff{" "}
                          <span className="text-[#3525cd] font-semibold">
                            in
                          </span>{" "}
                          seen:
                        </div>

                        <div className="pl-12">
                          <span className="text-[#3525cd] font-semibold">
                            return
                          </span>{" "}
                          [seen[diff], i]
                        </div>

                        <div className="pl-8 text-[#464555]">seen[n] = i</div>

                        <div className="pl-4 text-[#005338] italic">
                          # Optimal linear runtime passed
                        </div>

                        <div>
                          <span className="text-[#3525cd] font-semibold">
                            return
                          </span>{" "}
                          []
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Console */}
                  <div className="mt-4 pt-2 flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-[#283044] text-white text-xs font-mono shadow-sm">
                      <span className="w-2 h-2 rounded-full bg-[#6ffbbe] animate-pulse" />
                      $ python3 -m unittest -v
                    </div>

                    <span className="hidden sm:inline-block text-[11px] text-[#464555]">
                      Memory: 14.8 MB
                    </span>
                  </div>

                  {/* All Tests Passed Badge */}
                  <div className="absolute -bottom-6 -right-2 sm:-right-4 z-20 bg-white rounded-xl shadow-lg p-3 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#6ffbbe] flex items-center justify-center text-[#005338]">
                      <CircleCheck size={24} />
                    </div>

                    <div className="pr-2">
                      <div className="font-bold text-base">
                        All Tests Passed
                      </div>

                      <div className="text-xs font-mono text-[#005338]">
                        14/14 test cases (28ms)
                      </div>
                    </div>
                  </div>
                </div>

                {/* Feature Cards */}
                <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-2 mt-12">
                  <AuthFeatureCard
                    icon={Terminal}
                    title="450+ Labs"
                    description="LeetCode & interview-grade data structures."
                  />

                  <AuthFeatureCard
                    icon={Gauge}
                    title="Sub-50ms"
                    description="Instant sandboxed test container evaluation."
                  />

                  <AuthFeatureCard
                    icon={BadgeCheck}
                    title="Peer Reviews"
                    description="Learn idiomatic patterns from top solutions."
                  />
                </div>

                {/* Testimonial */}
                <div className="w-full mt-4 p-4 bg-[#f2f3ff] rounded-xl flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#4f46e5] text-white flex items-center justify-center font-bold shrink-0">
                    MK
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm italic leading-6">
                      “CodeLab made rigorous algorithmic prep feel natural. The
                      isolated runtime and zero-fluff IDE helped me crack my L4
                      technical interviews.”
                    </p>

                    <div className="text-[11px] text-[#464555] mt-1">
                      <strong className="text-[#131b2e]">Maya K.</strong> • CS
                      Junior @ CMU • Incoming SWE Intern
                    </div>
                  </div>
                </div>
              </div>
            </div>
    )
}

export default RightSideVisualSection;