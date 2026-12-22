/**
 * Mapping from logical `/assets/...` paths to Google Drive File IDs for heavy
 * project documents and modal videos hosted outside Git.
 */
const DRIVE_FILE_IDS: Record<string, string> = {
  "/assets/projects/evidence-pilot/docs/process/1/week1.pdf":
    "1ZaFOBI0XOkKDJ_ncQFqVxnKl58SPXjcj",
  "/assets/projects/evidence-pilot/docs/process/10/websocket-test.mp4":
    "1GlgcYW5syUQMq8VACg24my02r4nsVz1p",
  "/assets/projects/evidence-pilot/docs/process/13/final-review.mp4":
    "1bmMmJ7kqYzKjzCSKu3CSX9cnUHoKwfuV",
  "/assets/projects/evidence-pilot/docs/process/2/week2.pdf":
    "1IxZcqA4PGsC7-VTANuea6fDHqKVcg_SF",
  "/assets/projects/evidence-pilot/docs/process/3/admin-screen.mp4":
    "10zQjynFoiqlzRvfMD2F3z3H1JHJENY0H",
  "/assets/projects/evidence-pilot/docs/process/3/homepage-screen.mp4":
    "1IG4eLrc_cLnI62Rt4_R3iJIeDW2Kjrkk",
  "/assets/projects/evidence-pilot/docs/process/3/instructor-screen.mp4":
    "1SzEdSSVidAKkQHUW1JaWMQg2ieQ5KbKW",
  "/assets/projects/evidence-pilot/docs/process/3/student-screen.mp4":
    "1UPtBKYVLUMJO4jkyUbnQmhvif6Bc4n9S",
  "/assets/projects/evidence-pilot/docs/process/3/week3.pdf":
    "1EuMdFygAQCuUgpeyXycv4ZVracxLvDq8",
  "/assets/projects/evidence-pilot/docs/process/4/student-screen.mp4":
    "1ommcs3WjomBK6wZfoFKhhD63M_bphWxk",
  "/assets/projects/evidence-pilot/docs/process/5/Week5.mp4":
    "1T8mDf6pi_c2KyykJIASA_bRJWZcGpQZr",
  "/assets/projects/evidence-pilot/docs/process/6/review2-note.pdf":
    "1XEDMso-y2E282Gv82wedB08uHm6ZyUUs",
  "/assets/projects/evidence-pilot/docs/process/6/Week 6.mp4":
    "1QVFtYCvCkuq7H1cTMuQ9JpHD3PpQmGuw",
  "/assets/projects/evidence-pilot/docs/process/7/Week7.mp4":
    "1RCix1sw25fMzL4pmAA0BQGdlEU_pF45z",
  "/assets/projects/evidence-pilot/docs/process/8/Citation-review.mp4":
    "1Xe5ykaxhSMbIg3KQflZI3AWfK8EsQ40-",
  "/assets/projects/evidence-pilot/docs/process/8/Invite-Account.mp4":
    "1gw_S-rurO4J49dAIWqNRFVWAmMMLxJJZ",
  "/assets/projects/evidence-pilot/docs/process/8/UI-rework.mp4":
    "11Vn8AhTn6_5YJAJkBNuVCq9-lTY2wsQ1",
  "/assets/projects/evidence-pilot/docs/process/9/Feedback-guide.mp4":
    "12rY7hREsYLVF7ia9T44om89JyAgwsgDV",
  "/assets/projects/evidence-pilot/docs/process/9/Review3-note.pdf":
    "1coFKorO4uE-nJds-TktaTcyo-T1Ap10H",
  "/assets/projects/evidence-pilot/docs/project-requirement.pdf":
    "1S_XuDHaJ44DmNETJECVWzaHLjairqL9W",
  "/assets/projects/evidence-pilot/docs/records/BienBanHop_Capstone_Week 10.docx":
    "1YSM1DCVT-rpJa54Vt-2JCy_sfQjJdtQY",
  "/assets/projects/evidence-pilot/docs/records/BienBanHop_Capstone_Week 12.docx":
    "14nQFsNYWPWbL4yTU0wE_wwGhyaRFjt4i",
  "/assets/projects/evidence-pilot/docs/records/BienBanHop_Capstone_Week 2.docx":
    "1QBg_weNmx_MCmzES34QjcuQ6CJtKdnHn",
  "/assets/projects/evidence-pilot/docs/records/BienBanHop_Capstone_Week 4.docx":
    "10WMZs5A7f43KyupIcJcxsM0-g8CHCxtR",
  "/assets/projects/evidence-pilot/docs/records/BienBanHop_Capstone_Week 5.docx":
    "1bdFr5mPgZZxSU6Q7cB65l6ijeSvzOWXG",
  "/assets/projects/evidence-pilot/docs/records/BienBanHop_Capstone_Week 6.docx":
    "1RmiIwn-fPb6uHuvB6n4T6OA4k6O17xSA",
  "/assets/projects/evidence-pilot/docs/records/BienBanHop_Capstone_Week 7.docx":
    "1yVCkp51roywNuaosioTE1a6UR87R4Uj0",
  "/assets/projects/evidence-pilot/docs/records/BienBanHop_Capstone_Week 8.docx":
    "1pG3zr5WIHWSOMaeRq6lerIUs_OW2uk_A",
  "/assets/projects/evidence-pilot/docs/records/EvidencePilot_Report_Final.docx":
    "1HQdgb07cMywYKT2G8iJW6Q_1Ei1v_P65",
  "/assets/projects/evidence-pilot/docs/reports/Report1_EvidencePilot.pdf":
    "1CVTlHXyt7XvGzB2YBaCOhzm-h7ttCmNS",
  "/assets/projects/evidence-pilot/docs/reports/Report2_EvidencePilot_Project Management Plan.pdf":
    "1xfGU40t5ZhCkUPILy-1YSqhf8gNA76oI",
  "/assets/projects/evidence-pilot/docs/reports/Report3_Software Requirement Specification.pdf":
    "1NtWKwB2HuWICx5t3YU3fnLWOjBTWc1aC",
  "/assets/projects/evidence-pilot/docs/reports/Report4_Software Design Document.pdf":
    "1i5Lw1nDoNm5F2nirCNHo09hpgfAxwL5J",
  "/assets/projects/evidence-pilot/docs/reports/Report5_Test Documentation.pdf":
    "1ZHpEl9LjuEHwpA1ntp00iktO9HB-U569",
  "/assets/projects/evidence-pilot/docs/reports/Report6_Software User Guides.pdf":
    "1b4axYi2T_K38O14_ZAi57Rl094VIe3_7",
  "/assets/projects/evidence-pilot/docs/reports/Report7_Final Project Report.pdf":
    "1Ewca1ipV1jIPGQhl1g5qjNTK8ga5epn8",
  "/assets/projects/kos/docs/KOS Japan Presentation.pdf":
    "1WG1lNvMIzwnBwWFsNpK9zAJcDc4IB1OA",
  "/assets/projects/service-sphere/docs/cp1-brainstorm-vi.pdf":
    "1tFqoIVWaTdaYjev03ROlH56wjTqfGE6e",
  "/assets/projects/service-sphere/docs/cp1-concept-brief.pdf":
    "1ZIymGwJxrJrJyt-xZFVue357OHkTwigR",
  "/assets/projects/service-sphere/docs/cp2-presentation.pdf":
    "1-paLfLlPATVKwQbikpT2XwLxAc0FVcNL",
  "/assets/projects/service-sphere/docs/cp2-research-report.pdf":
    "1saxzq5_0wyygxzeH-hU2vWFZRKtnVY0l",
  "/assets/projects/service-sphere/docs/cp3-mvp-presentation.pdf":
    "1jVEguMs3WzrZV8VTrQfklu3BjhOVWPb3",
  "/assets/projects/service-sphere/docs/cp3-technician-workflow.pdf":
    "1u8sg4X5VH9u4u7m4vBdjeItJbtzjcLwS",
  "/assets/projects/service-sphere/docs/cp3-ui-feedback-notes.pdf":
    "1yE6oyhPU61gGq6Qpgr-TdeQW8kKU9NsN",
  "/assets/projects/service-sphere/docs/cp4-pitch-deck.pdf":
    "1qHyKbe8OKlaXoaoZ_ccSQoq_FNu0z1JA",
  "/assets/projects/service-sphere/docs/exe201-execution-report.pdf":
    "1aVuZtTvj5P3ZdW50PEz-NwOLvg5yUrda",
  "/assets/projects/service-sphere/docs/exe201-requirements.pdf":
    "1DCINC2tp_7SjON7gmdu5Qc13Nctf4zlp",
  "/assets/projects/work-social-network/docs/Function Requirements.pdf":
    "1oAVXkhyHE5lKrKob22vxRTrZ1zWPX3gf",
};

export function getDriveFileId(assetPath: string): string | undefined {
  return DRIVE_FILE_IDS[assetPath];
}

export function getDrivePreviewUrl(fileId: string): string {
  return `https://drive.google.com/file/d/${fileId}/preview`;
}

export function getDriveViewUrl(fileId: string): string {
  return `https://drive.google.com/file/d/${fileId}/view`;
}

export function getDriveDownloadUrl(fileId: string): string {
  return `https://drive.google.com/uc?export=download&id=${fileId}`;
}
