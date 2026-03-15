export const hollandData: Record<string, { name: string; careers: string }> = {
  "R": { name: "Nhóm Kỹ thuật (Realistic)", careers: "Kỹ sư, kỹ thuật viên, kiến trúc sư, vận động viên chuyên nghiệp..." },
  "I": { name: "Nhóm Nghiên cứu (Investigative)", careers: "Bác sĩ, nhà khoa học, kỹ sư, chuyên gia dữ liệu..." },
  "A": { name: "Nhóm Nghệ thuật (Artistic)", careers: "Designer, content creator, đạo diễn, nhà sản xuất âm nhạc..." },
  "S": { name: "Nhóm Xã hội (Social)", careers: "Giáo viên, bác sĩ tâm lý, điều dưỡng, nhân sự..." },
  "E": { name: "Nhóm Quản lý (Enterprising)", careers: "Doanh nhân, giám đốc sự kiện, luật sư, nhà ngoại giao..." },
  "C": { name: "Nhóm Nghiệp vụ (Conventional)", careers: "Kế toán, kiểm toán, công chức, chuyên viên lưu trữ dữ liệu..." }
};

export const traitDescriptions: Record<string, string> = {
  "R": "**Nhóm Kỹ thuật (Realistic):** Bạn thích hành động thực tế, làm việc với máy móc, công cụ, thiên nhiên và nhìn thấy kết quả rõ ràng.",
  "I": "**Nhóm Nghiên cứu (Investigative):** Bạn có tư duy logic, tò mò, thích phân tích số liệu và khám phá nguyên lý đằng sau mọi hiện tượng.",
  "A": "**Nhóm Nghệ thuật (Artistic):** Bạn giàu trí tưởng tượng, yêu thích màu sắc, âm thanh, câu chữ và luôn muốn sáng tạo theo cách riêng.",
  "S": "**Nhóm Xã hội (Social):** Bạn thấu cảm, biết lắng nghe và muốn mang lại giá trị tích cực cho người khác, thích làm việc với cộng đồng.",
  "E": "**Nhóm Quản lý (Enterprising):** Bạn tự tin, chủ động, có tố chất lãnh đạo và yêu thích kinh doanh, đàm phán, tổ chức sự kiện.",
  "C": "**Nhóm Nghiệp vụ (Conventional):** Bạn cẩn thận, gọn gàng, thích các quy trình rõ ràng và làm việc với giấy tờ, dữ liệu, con số."
};

export const quizQuestions = [
  { id: 1, val: "R", text: "Sửa chữa đồ đạc, lắp ráp máy móc, làm thủ công." },
  { id: 2, val: "R", text: "Thích các hoạt động ngoài trời, chơi thể thao." },
  { id: 3, val: "I", text: "Giải các bài toán khó, viết code lập trình." },
  { id: 4, val: "I", text: "Tìm hiểu kiến thức khoa học, khám phá tự nhiên." },
  { id: 5, val: "A", text: "Vẽ tranh, thiết kế, chụp ảnh hoặc quay video." },
  { id: 6, val: "A", text: "Thích tự do sáng tạo, viết lách, chơi nhạc cụ." },
  { id: 7, val: "S", text: "Lắng nghe, tâm sự và đưa ra lời khuyên cho bạn bè." },
  { id: 8, val: "S", text: "Tham gia các hoạt động tình nguyện, câu lạc bộ ở trường." },
  { id: 9, val: "E", text: "Làm nhóm trưởng, thuyết trình trước lớp." },
  { id: 10, val: "E", text: "Thích kinh doanh, buôn bán nhỏ lẻ, thuyết phục người khác." },
  { id: 11, val: "C", text: "Sắp xếp góc học tập ngăn nắp, ghi chép bài vở rõ ràng." },
  { id: 12, val: "C", text: "Làm việc với con số, tính toán chi tiêu có kế hoạch." }
];

export const allSubjects = [
  "Toán", "Vật Lý", "Hóa Học", "Sinh Học", "Tin Học",
  "Ngữ Văn", "Tiếng Anh", "Lịch Sử", "Địa Lý", "GDCD",
  "Mỹ Thuật", "Âm Nhạc"
];

export function getFormulaResult(trait: string, subjects: string[]) {
  // Kết quả mặc định (fallback)
  let title = "Đa Năng Cốt Lõi";
  let desc =
    "Sự kết hợp giữa tính cách của bạn và các môn học này cho thấy bạn là người có khả năng thích nghi cao, có thể đảm nhận các vị trí cầu nối giữa nhiều bộ phận khác nhau.";
  let action =
    "Học đều các môn, tập trung phát triển kỹ năng mềm (giao tiếp, làm việc nhóm) và tham gia nhiều hoạt động ngoại khóa để khám phá thêm.";

  const hasAny = (list: string[]) => list.some((s) => subjects.includes(s));

  // 1. Nhóm Nghiên cứu (I)
  if (trait === "I") {
    if (hasAny(["Toán", "Vật Lý", "Hóa Học", "Sinh Học"])) {
      title = "Bác Sĩ / Dược Sĩ / Nhà Khoa Học Ứng Dụng";
      desc =
        "Bạn có bộ óc tò mò, thích khám phá nguyên lý hoạt động của cơ thể người hoặc các hiện tượng tự nhiên. Tư duy phân tích là vũ khí mạnh nhất của bạn.";
      action =
        "Lập kế hoạch ôn thi thật vững tổ hợp Khoa học Tự nhiên. Đặt mục tiêu đỗ vào các lớp chuyên Lý, Hóa, Sinh ở cấp 3.";
    } else if (hasAny(["Địa Lý", "Sinh Học", "Hóa Học"])) {
      title = "Nhà Môi Trường Học / Chuyên Gia Khí Tượng";
      desc =
        "Bạn thích nghiên cứu các hiện tượng tự nhiên, khí hậu và hệ sinh thái. Các vấn đề biến đổi khí hậu là bài toán bạn muốn giải quyết.";
      action =
        "Tìm hiểu về các chiến dịch bảo vệ môi trường, xem phim tài liệu về tự nhiên và duy trì điểm tốt môn Sinh, Địa.";
    } else if (hasAny(["Ngữ Văn", "Tiếng Anh", "Lịch Sử"])) {
      title = "Nhà Nghiên Cứu Ngôn Ngữ / Sử Học / Quan Hệ Quốc Tế";
      desc =
        "Bạn đam mê đào sâu vào nguồn gốc ngôn ngữ, văn hóa và các sự kiện định hình thế giới. Nhóm Nghiên cứu kết hợp với môn xã hội tạo ra tư duy phản biện sắc bén.";
      action =
        "Nâng cấp từ vựng tiếng Anh lên mức học thuật chuyên sâu. Đọc nhiều sách về lịch sử thế giới và tập viết các bài luận phân tích.";
    } else if (hasAny(["Toán", "Tiếng Anh", "GDCD"])) {
      title = "Chuyên Gia Kinh Tế Vĩ Mô / Nhà Phân Tích Chính Sách";
      desc =
        "Bạn thích dùng số liệu, logic để phân tích các quy luật xã hội và dòng chảy kinh tế thay vì các vấn đề tự nhiên.";
      action =
        "Tập đọc các bản tin kinh tế cơ bản, theo dõi thời sự thế giới và giữ vững tư duy logic của môn Toán.";
    } else if (hasAny(["Tin Học", "Toán"])) {
      title = "Kỹ Sư Phần Mềm / Chuyên Gia Dữ Liệu AI";
      desc =
        "Sự tò mò kết hợp cùng tư duy logic biến bạn thành người giải mã những hệ thống phức tạp. Công nghệ thông tin, khoa học dữ liệu chính là sân chơi của bạn.";
      action =
        "Tự học thử một ngôn ngữ lập trình như Python. Giữ vững điểm Toán > 8.0 và cân nhắc thi vào lớp chuyên Tin.";
    }
  }
  // 2. Nhóm Nghệ thuật (A)
  else if (trait === "A") {
    if (hasAny(["Toán", "Tin Học", "Mỹ Thuật"])) {
      title = "Thiết Kế UI/UX / Lập Trình Game / Đạo Diễn 3D";
      desc =
        "Cầu nối hoàn hảo giữa nghệ thuật bay bổng và công nghệ hiện đại. Bạn muốn các ứng dụng không chỉ chạy mượt mà còn phải đẹp mắt.";
      action =
        "Mày mò các công cụ thiết kế website (Figma, Canva) hoặc làm quen với các engine làm game đơn giản.";
    } else if (hasAny(["Lịch Sử", "Địa Lý", "Mỹ Thuật", "Ngữ Văn"])) {
      title = "Thiết Kế Thời Trang / Cử Nhân Bảo Tồn / Giám Tuyển Nghệ Thuật";
      desc =
        "Bạn lấy cảm hứng từ những câu chuyện quá khứ, văn hóa dân tộc và địa lý để thổi hồn vào các tác phẩm nghệ thuật, trang phục.";
      action =
        "Tìm hiểu về lịch sử mỹ thuật, thử thiết kế một bộ trang phục hoặc vẽ tranh lấy cảm hứng từ văn hóa truyền thống.";
    } else if (hasAny(["Âm Nhạc", "Tin Học", "Vật Lý"])) {
      title = "Nhà Sản Xuất Âm Nhạc Điện Tử / Kỹ Sư Âm Thanh";
      desc =
        "Bạn biết cách kết hợp cảm xúc âm nhạc với sự chính xác của công nghệ và sóng âm để tạo ra những bản beat bùng nổ.";
      action =
        "Tìm hiểu các phần mềm làm nhạc cơ bản (như FL Studio, GarageBand) và rèn luyện kỹ năng cảm âm bằng cách nghe nhạc đa thể loại.";
    } else if (hasAny(["Ngữ Văn", "Tiếng Anh", "Âm Nhạc", "Mỹ Thuật"])) {
      title = "Giám Đốc Sáng Tạo / Content Creator";
      desc =
        "Bạn nhạy cảm với âm thanh, màu sắc và câu chữ; thế giới của bạn là những ý tưởng không giới hạn. Ngôn từ và hình ảnh là công cụ mạnh mẽ của bạn.";
      action =
        "Bắt đầu viết blog cá nhân, thử thiết kế một ấn phẩm thực tế cho lớp hoặc tập tành xây kênh Tiktok/Fanpage với nội dung tích cực.";
    }
  }
  // 3. Nhóm Quản lý (E)
  else if (trait === "E") {
    if (hasAny(["Toán", "Hóa Học", "Sinh Học"])) {
      title = "CEO Startup Công Nghệ Sinh Học / Kinh Doanh Dược Phẩm";
      desc =
        "Bạn muốn biến các công trình nghiên cứu khoa học tự nhiên thành các sản phẩm thương mại có tính ứng dụng cao để kinh doanh.";
      action =
        "Tìm hiểu về các dự án nông nghiệp sạch, mỹ phẩm tự nhiên và tham gia các cuộc thi khoa học kỹ thuật cấp trường.";
    } else if (hasAny(["Âm Nhạc", "Mỹ Thuật", "Tiếng Anh", "Ngữ Văn"])) {
      title = "Quản Lý Nghệ Sĩ / Giám Đốc Sự Kiện Giải Trí";
      desc =
        "Bạn có tầm nhìn kinh doanh và biết cách kiếm tiền từ các sản phẩm nghệ thuật, kết nối nghệ sĩ với công chúng.";
      action =
        "Thử sức làm Trưởng ban tổ chức các buổi văn nghệ cho lớp, làm MC hoặc tìm kiếm, kết nối tài năng trong trường.";
    } else if (hasAny(["Ngữ Văn", "Lịch Sử", "Địa Lý", "Tiếng Anh", "GDCD"])) {
      title = "Luật Sư / Chuyên Viên Ngoại Giao / Báo Chí";
      desc =
        "Bạn có khả năng lập luận sắc bén, bảo vệ quan điểm và tạo tầm ảnh hưởng rộng lớn tới công chúng. Sự nhạy bén xã hội của bạn cực kỳ tốt.";
      action =
        "Tham gia các câu lạc bộ tranh biện (Debate). Tập phân tích các sự kiện thời sự và rèn luyện kỹ năng Thuyết trình (Public Speaking).";
    } else if (hasAny(["Toán", "Tin Học", "Tiếng Anh"])) {
      title = "Doanh Nhân / Chuyên Gia Marketing / Tài Chính";
      desc =
        "Bạn nhạy bén với các con số, giỏi giao tiếp và luôn nảy ra những ý tưởng kinh doanh hay tổ chức sự kiện. Tố chất lãnh đạo chảy trong máu bạn.";
      action =
        "Thử sức với vai trò Lớp trưởng, Trưởng nhóm. Tập gọi vốn (xin tài trợ) cho các hoạt động của lớp hoặc làm quản lý quỹ ngân sách.";
    }
  }
  // 4. Nhóm Xã hội (S)
  else if (trait === "S") {
    if (hasAny(["Sinh Học", "Tiếng Anh"])) {
      title = "Bác Sĩ Tâm Thần Học / Điều Dưỡng / Dinh Dưỡng";
      desc =
        "Bạn muốn trực tiếp chăm sóc sức khỏe thể chất và tinh thần cho cộng đồng. Khả năng thấu hiểu con người là sức mạnh lớn nhất của bạn.";
      action =
        "Rèn luyện sự kiên nhẫn. Tìm hiểu các kiến thức sơ cứu cơ bản và tâm lý học lứa tuổi dậy thì.";
    } else if (hasAny(["Mỹ Thuật", "Âm Nhạc", "Ngữ Văn"])) {
      title = "Trị Liệu Tâm Lý Qua Nghệ Thuật / Giáo Viên Năng Khiếu";
      desc =
        "Bạn dùng sự mềm mại của nghệ thuật, âm nhạc và ngôn từ để chữa lành tổn thương hoặc truyền cảm hứng tích cực cho người khác.";
      action =
        "Chia sẻ năng khiếu vẽ, hát cho các em nhỏ hơn hoặc tìm hiểu thêm về tâm lý học hành vi.";
    } else if (hasAny(["Toán", "Tin Học", "GDCD"])) {
      title = "Điều Phối Viên NGO / Quản Lý Dự Án Xã Hội";
      desc =
        "Bạn dùng tư duy hệ thống và sức mạnh của công nghệ để lan tỏa các chiến dịch, giải quyết các vấn đề an sinh xã hội.";
      action =
        "Lên ý tưởng cho một dự án quyên góp nhỏ trong trường hoặc lập một fanpage tuyên truyền những việc làm tốt.";
    } else if (hasAny(["Ngữ Văn", "Tiếng Anh", "GDCD", "Lịch Sử", "Địa Lý"])) {
      title = "Cố Vấn Tâm Lý / Giáo Viên / Nhân Sự";
      desc =
        "Bạn có sự thấu cảm cao, biết lắng nghe và luôn muốn mang lại giá trị tích cực, định hướng cho người khác.";
      action =
        "Trở thành người hòa giải những xích mích trong lớp. Tham gia các hoạt động tình nguyện hoặc hướng dẫn bài cho các em khóa dưới.";
    }
  }
  // 5. Nhóm Nghiệp vụ (C)
  else if (trait === "C") {
    if (hasAny(["Vật Lý", "Hóa Học", "Toán"])) {
      title =
        "Kiểm Định Viên Chất Lượng (QA/QC) / Kỹ Thuật Viên Phòng Lab";
      desc =
        "Mọi sản phẩm, số liệu thực nghiệm đều phải qua sự kiểm tra nghiêm ngặt của bạn. Bạn không bao giờ thỏa hiệp với sai sót.";
      action =
        "Rèn tính cẩn thận. Tham gia phụ giúp thầy cô chuẩn bị dụng cụ, hóa chất chuẩn xác trong các giờ thực hành Lý, Hóa.";
    } else if (hasAny(["Địa Lý", "Lịch Sử", "GDCD"])) {
      title = "Công Chức Nhà Nước / Chuyên Viên Lưu Trữ / Cán Bộ Địa Chính";
      desc =
        "Bạn tuân thủ luật lệ, thích sự ổn định và có khả năng quản lý hệ thống giấy tờ hành chính, dữ liệu lịch sử – địa lý phức tạp.";
      action =
        "Xung phong làm cờ đỏ, quản lý sổ đầu bài hoặc sổ tay kỷ luật của lớp một cách công tâm và chi tiết.";
    } else if (hasAny(["Toán", "Tin Học"])) {
      title = "Kế Toán / Kiểm Toán / Chuyên Viên Dữ Liệu";
      desc =
        "Bạn cẩn thận, chi tiết và không bao giờ để sai sót lọt qua mắt mình. Kết hợp với Toán/Tin, bạn sẽ là người nắm giữ hệ thống dữ liệu cốt lõi.";
      action =
        "Làm thủ quỹ cho lớp để rèn luyện tính minh bạch. Học sử dụng thành thạo Excel/Google Sheets để làm bảng biểu.";
    } else if (hasAny(["Tiếng Anh", "Ngữ Văn"])) {
      title = "Biên Phiên Dịch / Quản Lý Hồ Sơ – Pháp Lý";
      desc =
        "Bạn có khả năng tổ chức câu chữ chuẩn xác, dịch thuật sát nghĩa và xử lý lượng lớn tài liệu học thuật một cách chuyên nghiệp.";
      action =
        "Rèn luyện sự chuẩn xác trong ngữ pháp, chính tả. Tạo thói quen sắp xếp tài liệu học tập thật logic và ngăn nắp trên máy tính.";
    }
  }
  // 6. Nhóm Kỹ thuật (R)
  else if (trait === "R") {
    if (hasAny(["Sinh Học", "Vật Lý", "GDCD"])) {
      title = "Kỹ Thuật Viên Vật Lý Trị Liệu / Huấn Luyện Viên Thể Thao";
      desc =
        "Bạn hiểu về cơ thể người và nguyên lý chuyển động, thích giúp người khác phục hồi sức khỏe bằng các bài tập thực tế thay vì chỉ uống thuốc.";
      action =
        "Tích cực tham gia các môn thể thao (bóng rổ, bơi lội...), học các kỹ năng giãn cơ, sơ cứu chấn thương cơ bản.";
    } else if (hasAny(["Lịch Sử", "Địa Lý", "Sinh Học"])) {
      title = "Nhà Khảo Cổ Học / Kiểm Lâm / Hướng Dẫn Viên Sinh Thái";
      desc =
        "Bạn thích làm việc ngoài trời, băng rừng vượt suối để khám phá các di tích lịch sử hoặc bảo vệ hệ động thực vật.";
      action =
        "Tham gia các chuyến dã ngoại, cắm trại ngoài trời. Rèn luyện thể lực và đọc thêm sách về tự nhiên, địa lý.";
    } else if (hasAny(["Toán", "Vật Lý", "Tin Học"])) {
      title = "Kỹ Sư Lập Trình / Điện Tử / Tự Động Hóa";
      desc =
        "Thích hành động thực tế và hiểu luật vật lý, bạn là người kiến tạo nên công trình, thiết bị cho tương lai. Bạn thích vọc vạch máy móc, code.";
      action =
        "Mua các bộ lắp ráp mô hình STEM về thực hành. Đặt mục tiêu điểm cao môn Toán, Lý, Tin để thi khối tự nhiên.";
    } else if (hasAny(["Hóa Học", "Sinh Học", "Địa Lý"])) {
      title = "Kỹ Sư Nông Nghiệp / Môi Trường / Công Nghệ Thực Phẩm";
      desc =
        "Bạn thích thiên nhiên, thực vật và muốn tự tay cải tạo môi trường sống xung quanh bằng khoa học thực nghiệm chứ không chỉ là lý thuyết.";
      action =
        "Thử tự trồng một chậu cây thủy sinh hoặc làm các thí nghiệm vui tại nhà. Giữ vững phong độ môn Hóa và Sinh.";
    } else if (hasAny(["Toán", "Ngữ Văn", "Mỹ Thuật", "Âm Nhạc"])) {
      title = "Kiến Trúc Sư / Thiết Kế Nội Thất / Kỹ Thuật Viên";
      desc =
        "Bạn có sự bay bổng của nghệ thuật nhưng lại thích biến nó thành những bản vẽ kỹ thuật chính xác và những công trình, sản phẩm hiện hữu.";
      action =
        "Bắt đầu làm quen với các phần mềm vẽ 3D đơn giản hoặc học cách phác thảo (sketching) hình khối.";
    }
  }

  return { title, desc, action };
}