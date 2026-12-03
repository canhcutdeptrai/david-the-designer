// Chuỗi song ngữ viết dạng { en: '…', vi: '…' }. Chuỗi thường (tên riêng, tên công cụ)
// dùng chung cho cả hai ngôn ngữ. Mô tả từng trường: docs/DATA-MODEL.md
window.PORTFOLIO_DATA = {
  person: {
    name: 'Van The Duy',
    preferredName: 'David',
    initials: 'VD',
    title: 'Product Designer · Business Analyst · Solution Consultant',
    location: { en: 'Hanoi, Vietnam', vi: 'Hà Nội, Việt Nam' },
    languages: { en: 'Vietnamese · English', vi: 'Tiếng Việt · Tiếng Anh' },
    email: 'vantheduy2000@gmail.com',
    summary: 'Complex workflows turned into clear, scalable digital products, connecting user experience, business requirements, and technical delivery.',
    yearsProduct: '5+ years',
    yearsBA: '3+ years'
  },
  // Bốn nhóm năng lực xếp theo trình tự làm việc: yêu cầu → thiết kế → giải pháp → triển khai.
  // `id` giữ nguyên vì dự án tham chiếu qua `disciplines` và bộ lọc ở trang Work.
  capabilities: [
    {
      id: 'analysis',
      number: '01',
      title: { en: 'Requirements & Product', vi: 'Yêu cầu & sản phẩm' },
      icon: 'account_tree',
      statement: {
        en: 'AI-assisted discovery turns stakeholder input into PRDs, user stories, and acceptance criteria a team can review and approve.',
        vi: 'Tìm hiểu nhu cầu cùng AI, rồi chuyển ý kiến các bên thành PRD, user story và tiêu chí nghiệm thu để đội rà soát và duyệt.'
      },
      skills: [
        { en: 'AI-assisted discovery', vi: 'Tìm hiểu nhu cầu cùng AI' },
        { en: 'PRD & user stories', vi: 'PRD & user story' },
        'BRD / FRD / SRS',
        { en: 'Acceptance criteria', vi: 'Tiêu chí nghiệm thu' },
        'BPMN & UML',
        { en: 'Traceability', vi: 'Truy vết yêu cầu' }
      ]
    },
    {
      id: 'design',
      number: '02',
      title: { en: 'UX & Product Design', vi: 'Thiết kế UX & sản phẩm' },
      icon: 'draw',
      statement: {
        en: 'Design judgment paired with AI-assisted exploration gets from flows to tested prototypes in less time.',
        vi: 'Kết hợp con mắt thiết kế với AI để thử nhiều phương án, đi nhanh hơn từ user flow tới prototype đã kiểm thử.'
      },
      skills: [
        { en: 'User flows', vi: 'User flow' },
        { en: 'AI-assisted prototyping', vi: 'Dựng prototype cùng AI' },
        { en: 'Design systems', vi: 'Design system' },
        { en: 'Wireframes', vi: 'Wireframe' },
        { en: 'Usability testing', vi: 'Kiểm thử tính dễ dùng' },
        { en: 'Responsive design', vi: 'Thiết kế responsive' }
      ]
    },
    {
      id: 'systems',
      number: '03',
      title: { en: 'Solution & Systems', vi: 'Giải pháp & hệ thống' },
      icon: 'hub',
      statement: {
        en: 'Workflows, API behavior, data, and dashboards are defined in one spec that both people and AI tools can work from.',
        vi: 'Luồng hệ thống, API, dữ liệu và dashboard được mô tả trong một bản đặc tả chung, dùng cho cả người lẫn công cụ AI.'
      },
      skills: [
        { en: 'System workflows', vi: 'Luồng hệ thống' },
        { en: 'API integration', vi: 'Tích hợp API' },
        { en: 'Dashboard UX', vi: 'UX dashboard' },
        { en: 'SQL & data modeling', vi: 'SQL & mô hình dữ liệu' },
        { en: 'Data visualization', vi: 'Trực quan hoá dữ liệu' },
        'Accessibility'
      ]
    },
    {
      id: 'ai',
      number: '04',
      title: { en: 'Delivery with AI', vi: 'Triển khai cùng AI' },
      icon: 'psychology',
      statement: {
        en: 'Specs carry through to planning, UAT, and handoff. AI tools handle documentation and automation; a person reviews each step.',
        vi: 'Đưa đặc tả vào lập kế hoạch, UAT và bàn giao. Công cụ AI lo phần tài liệu và tự động hoá, còn mỗi bước đều có người rà soát.'
      },
      skills: [
        { en: 'Workflow automation', vi: 'Tự động hoá quy trình' },
        { en: 'UAT support', vi: 'Hỗ trợ UAT' },
        'Prompt engineering',
        { en: 'AI-assisted development', vi: 'Lập trình cùng AI' },
        { en: 'Agentic AI concepts', vi: 'Khái niệm Agentic AI' },
        { en: 'Frontend handoff', vi: 'Bàn giao cho frontend' }
      ]
    }
  ],
  projects: [
    {
      slug: 'beetrade',
      title: 'BeeTrade AI Trading Platform',
      shortTitle: 'AI trading platform',
      timeframe: { en: '2024 — Present', vi: '2024 — Hiện tại' },
      role: 'Product Design Lead · Product Consultant · Business Analyst',
      disciplines: ['design', 'analysis', 'ai', 'systems'],
      visual: 'market',
      summary: {
        en: 'A data-heavy trading experience spanning market monitoring, order management, wallet flows, portfolio tracking, reporting, and realtime dashboards.',
        vi: 'Trải nghiệm giao dịch nhiều dữ liệu, bao gồm theo dõi thị trường, quản lý lệnh, luồng ví, theo dõi danh mục, báo cáo và dashboard thời gian thực.'
      },
      // Để trống: điền vào thì trang tự hiện. Cấu trúc mẫu xem dự án `western-harbour` và docs/DATA-MODEL.md
      facts: [],
      parties: [],
      sources: [],
      scenario: {
        title: { en: '', vi: '' },
        lead: { en: '', vi: '' },
        cases: [],
        caption: { en: '', vi: '' }
      },
      // Hai bài toán mở đầu case study: nhãn của từng dòng nằm ở `case.biz.*` và `case.uxp.*` trong i18n.js
      business: {
        text: {
          en: 'BeeTrade is building a stock and crypto trading platform with AI features. Trading, wallet, transaction, reporting, and monitoring modules had to work as one product, with business logic, interface, and implementation aligned.',
          vi: 'BeeTrade xây dựng nền tảng giao dịch chứng khoán và crypto có tính năng AI. Các module giao dịch, ví, lịch sử giao dịch, báo cáo và giám sát phải vận hành như một sản phẩm, với logic nghiệp vụ, giao diện và phần triển khai khớp nhau.'
        },
        context: { en: 'A stock and crypto trading platform with AI features, in development since 2024.', vi: 'Nền tảng giao dịch chứng khoán và crypto có tính năng AI, phát triển từ năm 2024.' },
        goal: { en: 'Ship several business modules on one consistent product language, with fewer production issues.', vi: 'Phát hành nhiều module nghiệp vụ trên một ngôn ngữ sản phẩm thống nhất, ít lỗi lọt ra môi trường vận hành.' },
        constraint: { en: 'Realtime data, settlement logic, and API behaviour that every design decision has to respect.', vi: 'Dữ liệu thời gian thực, logic settlement và hành vi API mà mọi quyết định thiết kế phải tuân theo.' }
      },
      ux: {
        text: {
          en: 'A trader follows prices, positions, balances, and orders at the same time. The interface has to keep dense, fast-changing data readable and make each step from placing an order to settlement clear.',
          vi: 'Người giao dịch theo dõi giá, vị thế, số dư và lệnh cùng một lúc. Giao diện phải giữ cho dữ liệu dày và đổi liên tục vẫn dễ đọc, đồng thời làm rõ từng bước từ đặt lệnh đến settlement.'
        },
        users: { en: 'Traders who watch the market and manage orders, wallets, and portfolios on the web.', vi: 'Người giao dịch theo dõi thị trường và quản lý lệnh, ví, danh mục trên nền tảng web.' },
        task: { en: 'Read the market, place and track orders, move funds, and review transactions and reports.', vi: 'Đọc thị trường, đặt và theo dõi lệnh, chuyển tiền, xem lại giao dịch và báo cáo.' },
        friction: { en: 'High data density and realtime updates across many modules that must behave consistently.', vi: 'Mật độ dữ liệu cao và cập nhật thời gian thực trên nhiều module cần hành xử nhất quán.' }
      },
      contributions: [
        {
          en: 'Defined requirements and end-to-end workflows across trading, wallet, transaction, reporting, and monitoring modules.',
          vi: 'Xác định yêu cầu và các quy trình từ đầu đến cuối cho những module giao dịch, ví, lịch sử giao dịch, báo cáo và giám sát.'
        },
        {
          en: 'Designed realtime dashboards, market monitoring, position tracking, and portfolio experiences for web platforms.',
          vi: 'Thiết kế dashboard thời gian thực, màn theo dõi thị trường, theo dõi vị thế và danh mục cho nền tảng web.'
        },
        {
          en: 'Built reusable design-system components and interaction patterns for data-heavy workflows.',
          vi: 'Xây dựng các component design system và mẫu tương tác dùng lại được cho quy trình nhiều dữ liệu.'
        },
        {
          en: 'Worked with Product, Engineering, BA, and QA on business-logic validation, API behavior, UAT, release planning, and product iteration.',
          vi: 'Phối hợp với Product, Engineering, BA và QA để kiểm chứng logic nghiệp vụ, hành vi API, UAT, kế hoạch phát hành và các vòng cải tiến sản phẩm.'
        },
        {
          en: 'Applied AI-assisted workflows to research, UX exploration, prototyping, documentation, and design iteration.',
          vi: 'Áp dụng quy trình có AI hỗ trợ vào nghiên cứu, khám phá UX, dựng prototype, viết tài liệu và các vòng lặp thiết kế.'
        }
      ],
      deliverables: [
        { en: 'Requirement map', vi: 'Bản đồ yêu cầu' },
        { en: 'End-to-end trading flows', vi: 'Luồng giao dịch từ đầu đến cuối' },
        { en: 'Realtime dashboard UX', vi: 'UX dashboard thời gian thực' },
        { en: 'Design system', vi: 'Design system' },
        { en: 'Interaction specifications', vi: 'Đặc tả tương tác' },
        { en: 'UAT support', vi: 'Hỗ trợ UAT' }
      ],
      outcomes: [
        {
          en: 'Established a reusable product language for complex trading and monitoring modules.',
          vi: 'Thiết lập một ngôn ngữ sản phẩm dùng lại được cho các module giao dịch và giám sát phức tạp.'
        },
        {
          en: 'Connected UX decisions with requirements and API logic throughout delivery.',
          vi: 'Gắn quyết định UX với yêu cầu và logic API trong suốt quá trình triển khai.'
        },
        {
          en: 'Supported iterative validation through UAT and cross-functional review.',
          vi: 'Hỗ trợ kiểm chứng qua nhiều vòng UAT và các buổi rà soát giữa các bộ phận.'
        }
      ],
      disclosure: {
        en: 'Summary only. Product screens, metrics, and confidential implementation details are left out.',
        vi: 'Chỉ là bản tóm tắt. Màn hình sản phẩm, số liệu và chi tiết triển khai bảo mật không được đưa lên.'
      }
    },
    {
      slug: 'western-harbour',
      title: 'Western Harbour Tunnel System',
      shortTitle: 'Control-room monitoring',
      timeframe: { en: 'Oct 2023 — Apr 2025', vi: '10/2023 — 04/2025' },
      role: 'UX Consultant · Business Analyst',
      disciplines: ['design', 'analysis', 'systems'],
      visual: 'control',
      cover: {
        src: 'assets/images/western-harbour/cover.webp',
        width: 1440, height: 960,
        alt: { en: 'Illustrative road tunnel with a curve and rows of ceiling lights', vi: 'Ảnh minh hoạ hầm đường bộ uốn cong với các dãy đèn trần' },
        caption: { en: 'AI-generated illustration of a road tunnel', vi: 'Ảnh minh hoạ hầm đường bộ tạo bằng AI' }
      },
      disclosureValue: { en: 'Overview and simulation', vi: 'Tổng quan và mô phỏng' },
      summary: {
        en: 'Yunex OMCS brings the tunnel overview, equipment status, and incident workflows into a shared control-room interface for Sydney’s Western Harbour Tunnel.',
        vi: 'Yunex OMCS đưa tổng quan đường hầm, trạng thái thiết bị và luồng sự cố về cùng một giao diện điều hành cho hầm Western Harbour ở Sydney.'
      },
      // Bối cảnh công khai: mọi dòng ở facts/parties đều lấy từ sources bên dưới
      facts: [
        { value: { en: '6.5 km', vi: '6,5 km' }, label: { en: 'Twin motorway tunnel under Sydney Harbour', vi: 'Hầm cao tốc đôi chạy dưới cảng Sydney' } },
        { value: '3 + 3', label: { en: 'Lanes, three in each direction', vi: 'Làn xe, mỗi hướng ba làn' } },
        { value: '1', label: { en: 'Application for operators to monitor and manage all tunnel systems', vi: 'Ứng dụng để điều hành viên theo dõi và điều khiển mọi hệ thống hầm' } },
        { value: { en: 'Dec 2023', vi: '12/2023' }, label: { en: 'Control-system contract announced publicly', vi: 'Hợp đồng hệ thống điều khiển được công bố' } }
      ],
      parties: [
        { name: 'Transport for NSW', role: { en: 'Client', vi: 'Chủ đầu tư' } },
        { name: 'ACCIONA', role: { en: 'Main contractor for Stage 2, including the tunnel fit-out', vi: 'Tổng thầu Giai đoạn 2, gồm cả phần lắp đặt cơ điện hầm' } },
        { name: 'Yunex Traffic', role: { en: 'Delivers Yunex OMCS, the operations management and control system, on Yutraffic Varia', vi: 'Cung cấp Yunex OMCS, hệ thống quản lý vận hành và điều khiển, trên nền Yutraffic Varia' } },
        { name: 'Van The Duy', role: { en: 'UX Consultant and Business Analyst on the Yunex OMCS product design team', vi: 'UX Consultant kiêm Business Analyst trong đội thiết kế sản phẩm Yunex OMCS' } }
      ],
      sources: [
        { label: { en: 'Yunex Traffic newsroom, 21 Dec 2023', vi: 'Tin từ Yunex Traffic, 21/12/2023' }, url: 'https://www.yunextraffic.com/newsroom/yunex-traffic-western-harbour-tunnel-sydney/' },
        { label: { en: 'Yunex Traffic in Australia', vi: 'Yunex Traffic tại Úc' }, url: 'https://www.yunextraffic.com/worldwide/australia/' }
      ],
      // Mục "Thực tế": sơ đồ và prototype dùng dữ liệu giả định.
      scenario: {
        title: { en: 'One control room, one shared interface.', vi: 'Một phòng điều khiển, một giao diện chung.' },
        lead: {
          en: 'Walk through an incident, then explore the system maps, equipment details, signs, and room overview that give operators context.',
          vi: 'Đi qua một tình huống sự cố, rồi xem cách bản đồ, chi tiết thiết bị, bảng biển và màn hình lớn cung cấp ngữ cảnh cho điều hành viên.'
        },
        caption: {
          en: 'Portfolio reconstruction with fictional layouts, zones, equipment, and incident records.',
          vi: 'Minh hoạ dựng cho portfolio với bố cục, phân vùng, thiết bị và hồ sơ sự cố giả định.'
        },
        // Danh mục gom nội dung các file workshop theo chủ đề; `caseId` trỏ tới mảng minh hoạ tương ứng
        inventory: [
          { caseId: 'shell', title: { en: 'Layout and navigation', vi: 'Bố cục và điều hướng' }, detail: { en: 'Expanded and compact navigation, subsystem icons, and the frames of the operations modules.', vi: 'Điều hướng mở rộng và thu gọn, biểu tượng theo phân hệ và các khung của module điều hành.' } },
          { caseId: 'maps', title: { en: 'Maps and zoom levels', vi: 'Bản đồ và mức thu phóng' }, detail: { en: 'The geographic map, system schematics, their zoom levels, and the map filters.', vi: 'Bản đồ địa lý, sơ đồ hệ thống, các mức thu phóng và bộ lọc trên bản đồ.' } },
          { caseId: 'maps', title: { en: 'Device details', vi: 'Chi tiết thiết bị' }, detail: { en: 'Device panels on the map, selection lists, and the device detail screens.', vi: 'Bảng thiết bị trên bản đồ, danh sách chọn và các màn hình chi tiết thiết bị.' } },
          { caseId: 'incident', title: { en: 'Incidents', vi: 'Sự cố' }, detail: { en: 'Incident lists, creating and verifying a record, the response-plan preview, and closing.', vi: 'Danh sách sự cố, tạo và xác minh hồ sơ, xem trước phương án ứng phó và đóng sự cố.' } },
          { caseId: 'signs', title: { en: 'Signs and components', vi: 'Bảng biển và component' }, detail: { en: 'Lane signals, sign states, and the component library shared by every view.', vi: 'Tín hiệu làn, trạng thái bảng biển và thư viện component dùng chung cho mọi màn hình.' } },
          { caseId: 'wall', title: { en: 'Room overview', vi: 'Tổng quan phòng điều khiển' }, detail: { en: 'The video-wall overview and the subsystems brought into one interface.', vi: 'Tổng quan trên màn hình ghép và các phân hệ được đưa về cùng một giao diện.' } }
        ],
        initialCase: 'incident',
        cases: [
          {
            id: 'shell',
            visual: 'shell',
            name: { en: 'Layout', vi: 'Bố cục' },
            title: { en: 'Navigation that makes room for the map.', vi: 'Điều hướng nhường chỗ cho bản đồ.' },
            text: {
              en: 'Expanded navigation keeps the subsystem labels readable. The compact variant leaves more room for the schematic, and one icon per subsystem identifies each view.',
              vi: 'Điều hướng mở rộng giúp đọc rõ nhãn của từng phân hệ. Bản thu gọn dành thêm chỗ cho sơ đồ, và mỗi phân hệ có một biểu tượng để nhận ra màn hình.'
            },
            alt: {
              en: 'The same screen twice: with expanded navigation showing icons and labels, and with compact navigation showing icons only and a wider map.',
              vi: 'Cùng một màn hình ở hai dạng: điều hướng mở rộng có biểu tượng và nhãn, điều hướng thu gọn chỉ có biểu tượng và bản đồ rộng hơn.'
            },
            points: [
              { en: 'Two navigation states: expanded and compact.', vi: 'Hai trạng thái điều hướng: mở rộng và thu gọn.' },
              { en: 'One icon per subsystem, reused across views.', vi: 'Mỗi phân hệ một biểu tượng, dùng lại ở mọi màn hình.' },
              { en: 'The detail panel keeps the surrounding map in view.', vi: 'Bảng chi tiết vẫn giữ bản đồ xung quanh trong tầm nhìn.' }
            ]
          },
          {
            id: 'wall',
            visual: 'wall',
            name: { en: 'Video wall', vi: 'Màn hình lớn' },
            title: { en: 'One overview on the wall, focused modules at the desk.', vi: 'Tổng quan trên màn hình lớn, module chi tiết ở bàn.' },
            text: {
              en: 'The overview is designed for the control room\'s video wall, the kind used to watch maps and traffic. Each module is then reworked to stay usable on the smaller screens at an operator\'s desk.',
              vi: 'Phần tổng quan được thiết kế cho màn hình ghép cỡ lớn của phòng điều khiển, loại hay dùng để theo dõi bản đồ và giao thông. Từng module sau đó được làm lại để vẫn dùng tốt trên màn hình nhỏ hơn ở bàn điều hành.'
            },
            alt: {
              en: 'A video wall showing the whole tunnel and four status tiles, linked to a desk monitor that shows one zone in detail.',
              vi: 'Màn hình ghép hiện toàn bộ đường hầm và bốn ô trạng thái, nối với màn hình bàn điều hành hiện chi tiết một vùng.'
            },
            points: [
              { en: 'Wall: the whole tunnel, legible from across the room.', vi: 'Màn hình lớn: thấy cả đường hầm, đọc được từ cuối phòng.' },
              { en: 'Desk: one module at a time, with the controls to act.', vi: 'Bàn điều hành: mỗi lần một module, đủ nút để thao tác.' },
              { en: 'Same symbols and colours on both, so nothing is relearned.', vi: 'Cùng ký hiệu và màu ở cả hai nơi, nên không phải học lại.' }
            ]
          },
          {
            id: 'signs',
            visual: 'signs',
            name: { en: 'Signs', vi: 'Bảng biển' },
            title: { en: 'A sign system that reads on screen as it does on the road.', vi: 'Bảng biển trên màn hình đọc giống như biển ngoài đường.' },
            text: {
              en: 'Lane signals, speed limits, and message signs appear on the interface as one consistent set. Each sign has defined states, so an operator can tell at once what drivers are seeing.',
              vi: 'Tín hiệu làn, biển tốc độ và biển thông báo hiện trên giao diện như một bộ thống nhất. Mỗi biển có các trạng thái xác định, nên điều hành viên biết ngay tài xế đang thấy gì.'
            },
            alt: {
              en: 'A set of signs: three lane signals, three speed limits, and a message sign, with on, off, and fault states and three sizes below.',
              vi: 'Một bộ biển: ba tín hiệu làn, ba biển tốc độ và một biển thông báo, bên dưới là trạng thái bật, tắt, lỗi và ba kích thước.'
            },
            points: [
              { en: 'Each sign type is drawn once and reused on every map.', vi: 'Mỗi loại biển vẽ một lần, dùng lại trên mọi bản đồ.' },
              { en: 'On, off, and fault differ in shape, not only in colour.', vi: 'Trạng thái bật, tắt, lỗi khác nhau về hình, không chỉ về màu.' },
              { en: 'Sizes are set to stay legible on the wall and at the desk.', vi: 'Kích thước được chọn để đọc rõ trên màn hình lớn lẫn ở bàn.' }
            ]
          },
          {
            id: 'maps',
            visual: 'maps',
            name: { en: 'System maps', vi: 'Bản đồ hệ thống' },
            title: { en: 'Find the location, then inspect the system.', vi: 'Định vị trước, xem chi tiết hệ thống sau.' },
            text: {
              en: 'The geographic map provides location context. System schematics group equipment by function so operators can read ventilation, lighting, power, or water in more detail.',
              vi: 'Bản đồ địa lý giúp định vị trong toàn tuyến. Sơ đồ gom thiết bị theo chức năng để điều hành viên xem kỹ hơn từng hệ thống thông gió, chiếu sáng, điện hoặc nước.'
            },
            alt: {
              en: 'A twin tunnel with six zones. Buttons switch the devices shown: fans, lights, power, water, or other equipment.',
              vi: 'Hầm đôi chia sáu vùng. Các nút đổi nhóm thiết bị đang hiện: quạt, đèn, điện, nước hoặc thiết bị khác.'
            },
            layers: [
              {
                id: 'vent', label: { en: 'Ventilation', vi: 'Thông gió' },
                note: { en: 'Jet fans and airflow direction', vi: 'Quạt phản lực và hướng gió' },
                device: { name: { en: 'Jet fan', vi: 'Quạt phản lực' }, area: 'Z3 · S', state: { en: 'Needs review', vi: 'Cần kiểm tra' } }
              },
              {
                id: 'light', label: { en: 'Lighting', vi: 'Chiếu sáng' },
                note: { en: 'Luminaires by zone', vi: 'Dãy đèn theo khu vực' },
                device: { name: { en: 'Lighting group', vi: 'Cụm đèn' }, area: 'Z2 · N', state: { en: 'On', vi: 'Đang bật' } }
              },
              {
                id: 'power', label: { en: 'Power', vi: 'Điện' },
                note: { en: 'Substations and distribution points', vi: 'Trạm biến áp và điểm phân phối' },
                device: { name: { en: 'Distribution point', vi: 'Điểm phân phối' }, area: 'Z3 · S', state: { en: 'Available', vi: 'Sẵn sàng' } }
              },
              {
                id: 'water', label: { en: 'Water', vi: 'Nước' },
                note: { en: 'Water line and drainage equipment', vi: 'Tuyến ống và thiết bị thoát nước' },
                device: { name: { en: 'Drainage pump', vi: 'Bơm thoát nước' }, area: 'Z3 / Z4', state: { en: 'Standby', vi: 'Đang chờ' } }
              },
              {
                id: 'other', label: { en: 'Other equipment', vi: 'Thiết bị khác' },
                note: { en: 'Entry barriers and cross-passage doors', vi: 'Thanh chắn cửa vào và cửa ngách' },
                device: { name: { en: 'Cross-passage door', vi: 'Cửa ngách' }, area: 'Z4 / Z5', state: { en: 'Open', vi: 'Đang mở' } }
              }
            ],
            points: [
              { en: 'Zoom levels give the overview and close-up different roles.', vi: 'Mỗi mức thu phóng phục vụ một góc nhìn tổng quan hoặc chi tiết.' },
              { en: 'Filters adjust the information visible on the map.', vi: 'Bộ lọc điều chỉnh lượng thông tin đang hiện trên bản đồ.' },
              { en: 'Choose a layer to inspect a sample device while the map stays in view.', vi: 'Chọn lớp để xem thiết bị mẫu trong khi bản đồ vẫn hiện bên trên.' }
            ]
          },
          {
            id: 'incident',
            visual: 'incident',
            name: { en: 'Incidents', vi: 'Sự cố' },
            title: { en: 'From a map alert to an incident record.', vi: 'Từ cảnh báo trên bản đồ đến hồ sơ sự cố.' },
            text: {
              en: 'The workshops connect the map, incident list, and response plan. Choose a stage to see what the operator needs to know as the record changes.',
              vi: 'Workshop nối bản đồ, danh sách sự cố và phương án ứng phó. Chọn từng bước để xem điều hành viên cần biết gì khi hồ sơ đổi trạng thái.'
            },
            alt: {
              en: 'Illustrative tunnel overview. An event marker is highlighted in zone Z3 of the lower tube.',
              vi: 'Tổng quan hầm minh hoạ. Điểm sự kiện được đánh dấu ở vùng Z3 của ống hầm bên dưới.'
            },
            steps: [
              {
                id: 'locate', name: { en: 'Locate', vi: 'Định vị' }, status: { en: 'New alert', vi: 'Cảnh báo mới' },
                title: { en: 'Keep the event in view', vi: 'Giữ sự kiện trong tầm nhìn' },
                text: {
                  en: 'The map marker and detail panel refer to the same event. The operator can read what was reported while keeping the surrounding zone in view.',
                  vi: 'Điểm đánh dấu và bảng chi tiết cùng trỏ tới một sự kiện. Điều hành viên đọc nội dung cảnh báo mà vẫn thấy khu vực xung quanh.'
                },
                fields: [
                  { label: { en: 'Reported event', vi: 'Sự kiện được báo' }, value: { en: 'Stopped vehicle', vi: 'Xe dừng' } },
                  { label: { en: 'Selected area', vi: 'Khu vực đang xem' }, value: 'Z3 · S' }
                ]
              },
              {
                id: 'verify', name: { en: 'Verify', vi: 'Xác minh' }, status: { en: 'Under review', vi: 'Đang xác minh' },
                title: { en: 'Give verification its own state', vi: 'Dành trạng thái riêng cho bước xác minh' },
                text: {
                  en: 'The record keeps the initial report and the verification state visible together. The incident list can show which records still need review.',
                  vi: 'Hồ sơ hiện cùng lúc thông tin báo ban đầu và trạng thái xác minh. Danh sách sự cố cho biết hồ sơ nào vẫn cần kiểm tra.'
                },
                fields: [
                  { label: { en: 'Reported event', vi: 'Sự kiện được báo' }, value: { en: 'Stopped vehicle', vi: 'Xe dừng' } },
                  { label: { en: 'Verification', vi: 'Xác minh' }, value: { en: 'Review pending', vi: 'Chờ kiểm tra' } }
                ]
              },
              {
                id: 'compare', name: { en: 'Compare plans', vi: 'So sánh phương án' }, status: { en: 'Plan preview', vi: 'Xem trước phương án' },
                title: { en: 'Review both plans', vi: 'Đối chiếu hai phương án' },
                text: {
                  en: 'The workshop prototype gives each plan its own preview and includes a combined view. Operators can check what a draft would change before applying it.',
                  vi: 'Prototype workshop cho xem riêng từng phương án và xem cả hai trong một góc nhìn. Điều hành viên có thể kiểm tra thay đổi của bản dự thảo trước khi áp dụng.'
                },
                comparison: {
                  current: { en: 'Existing traffic advisory', vi: 'Thông báo giao thông hiện tại' },
                  proposed: { en: 'Draft advisory for the incident', vi: 'Thông báo dự thảo cho sự cố' }
                }
              },
              {
                id: 'archive', name: { en: 'Archive', vi: 'Lưu hồ sơ' }, status: { en: 'Closed', vi: 'Đã đóng' },
                title: { en: 'Keep closed records available for review', vi: 'Giữ hồ sơ đã đóng để tra cứu' },
                text: {
                  en: 'Active and archived incidents have separate lists. The active list can stay focused on open work while closed records remain available for review.',
                  vi: 'Sự cố đang xử lý và đã lưu có danh sách riêng. Danh sách đang xử lý tập trung vào việc còn mở, còn hồ sơ đã đóng vẫn tra cứu được.'
                },
                fields: [
                  { label: { en: 'Record status', vi: 'Trạng thái hồ sơ' }, value: { en: 'Closed', vi: 'Đã đóng' } },
                  { label: { en: 'List', vi: 'Danh sách' }, value: { en: 'Archived incidents', vi: 'Sự cố đã lưu' } }
                ]
              }
            ]
          },
          {
            id: 'network',
            visual: 'network',
            name: { en: 'Whole system', vi: 'Toàn hệ thống' },
            title: { en: 'One system brings equipment and traffic into view.', vi: 'Một hệ thống theo dõi cả thiết bị lẫn giao thông.' },
            text: {
              en: 'Yunex OMCS brings tunnel equipment and adjoining traffic systems into a shared operator interface. Equipment views group status and details by subsystem or device.',
              vi: 'Yunex OMCS đưa thiết bị trong hầm và hệ thống giao thông liền kề về cùng một giao diện. Màn hình thiết bị nhóm trạng thái và thông tin theo phân hệ hoặc thiết bị.'
            },
            alt: {
              en: 'The tunnel in the centre, inside one control system, linked to seven groups: cameras, power, water, ventilation, pedestrian tunnel, emergency, and adjoining traffic.',
              vi: 'Đường hầm ở giữa, trong một hệ thống điều khiển, nối với bảy nhóm: camera, điện, nước, thông gió, hầm đi bộ, khẩn cấp và giao thông phụ trợ.'
            },
            nodes: [
              { tone: 'ok', label: { en: 'Cameras', vi: 'Camera' } },
              { tone: 'ok', label: { en: 'Power', vi: 'Điện' } },
              { tone: 'ok', label: { en: 'Water', vi: 'Nước' } },
              { tone: 'ok', label: { en: 'Ventilation', vi: 'Thông gió' } },
              { tone: 'alert', label: { en: 'Pedestrian tunnel', vi: 'Hầm đi bộ' } },
              { tone: 'ok', label: { en: 'Emergency', vi: 'Khẩn cấp' } },
              { tone: 'ok', label: { en: 'Adjoining traffic', vi: 'Giao thông phụ trợ' } }
            ],
            points: [
              { en: 'Subsystem views group related equipment together.', vi: 'Màn hình phân hệ gom những thiết bị liên quan vào cùng chỗ.' },
              { en: 'Equipment panels bring status and related details together.', vi: 'Bảng thiết bị đặt trạng thái và thông tin liên quan cạnh nhau.' },
              { en: 'Monitoring and control actions have distinct roles in the interface.', vi: 'Theo dõi và thao tác điều khiển có vai trò riêng trong giao diện.' }
            ]
          }
        ]
      },
      // Hai bài toán mở đầu case study: nhãn của từng dòng nằm ở `case.biz.*` và `case.uxp.*` trong i18n.js
      business: {
        text: {
          en: 'A new 6.5 km motorway tunnel needs one system through which operators monitor and manage every tunnel sub-system. Operating standards had to become requirements and screens the project team could review, build, and audit.',
          vi: 'Một hầm cao tốc mới dài 6,5 km cần một hệ thống để điều hành viên theo dõi và điều khiển mọi hệ thống con. Tiêu chuẩn vận hành phải trở thành yêu cầu và màn hình mà đội dự án có thể rà soát, xây dựng và kiểm toán.'
        },
        context: { en: 'Yunex Traffic delivers the tunnel\'s operations management and control system as a subcontractor to ACCIONA, for Transport for NSW.', vi: 'Yunex Traffic cung cấp hệ thống quản lý vận hành và điều khiển của hầm, là thầu phụ của ACCIONA, cho Transport for NSW.' },
        goal: { en: 'Integrate the tunnel sub-systems in one application, so operators work from a single interface.', vi: 'Tích hợp các hệ thống con của hầm vào một ứng dụng, để điều hành viên làm việc trên một giao diện.' },
        constraint: { en: 'Traffic and operating standards, ISO and WCAG requirements, and documentation that supports audits.', vi: 'Tiêu chuẩn giao thông và vận hành, yêu cầu ISO và WCAG, cùng tài liệu phải phục vụ được kiểm toán.' }
      },
      ux: {
        text: {
          en: 'When an alert appears, the operator needs its location, the surrounding equipment state, and the next action. The interface had to preserve that context across maps, equipment details, and incident records.',
          vi: 'Khi có cảnh báo, điều hành viên cần biết vị trí, trạng thái thiết bị xung quanh và bước tiếp theo. Giao diện cần giữ ngữ cảnh khi chuyển giữa bản đồ, chi tiết thiết bị và hồ sơ sự cố.'
        },
        users: { en: 'Control-room operators, working between a shared video wall and the screens at their own desks.', vi: 'Điều hành viên phòng điều khiển, làm việc giữa màn hình ghép dùng chung và màn hình tại bàn của mình.' },
        task: { en: 'Locate an alert, read the state of the equipment around it, verify it, and choose a response.', vi: 'Định vị cảnh báo, đọc trạng thái thiết bị xung quanh, xác minh rồi chọn phương án ứng phó.' },
        friction: { en: 'Many sub-systems on dense maps: context is easily lost between the map, a device, and an incident record.', vi: 'Nhiều hệ thống con trên bản đồ dày thông tin: dễ mất ngữ cảnh giữa bản đồ, thiết bị và hồ sơ sự cố.' }
      },
      contributions: [
        {
          en: 'Translated operational standards into functional requirements and coordinated them with operations, engineering, and delivery stakeholders.',
          vi: 'Chuyển tiêu chuẩn vận hành thành yêu cầu chức năng và thống nhất với các bên vận hành, kỹ thuật và triển khai.'
        },
        {
          en: 'Designed the video-wall overview and adapted modules for the operator desk, including signs, subsystem maps, and device details.',
          vi: 'Thiết kế tổng quan cho màn hình ghép và điều chỉnh module tại bàn điều hành, gồm bảng biển, sơ đồ phân hệ và chi tiết thiết bị.'
        },
        {
          en: 'Designed incident and traffic workflows and documented how operators move between monitoring, verification, and response review.',
          vi: 'Thiết kế luồng sự cố và giao thông, đặc tả cách điều hành viên chuyển giữa theo dõi, xác minh và rà phương án ứng phó.'
        },
        {
          en: 'Built reusable OMCS navigation, symbols, and interface states with accessibility and information hierarchy in mind.',
          vi: 'Xây dựng điều hướng, ký hiệu và trạng thái dùng lại cho OMCS, chú trọng khả năng tiếp cận và phân cấp thông tin.'
        },
        {
          en: 'Prepared design specifications and maintained functional documentation for implementation, governance, and audit review.',
          vi: 'Chuẩn bị đặc tả thiết kế và duy trì tài liệu chức năng phục vụ triển khai, quản trị và kiểm toán.'
        }
      ],
      process: {
        title: { en: 'From operator tasks to engineering handoff', vi: 'Từ nghiệp vụ điều hành đến bàn giao kỹ thuật' },
        lead: {
          en: 'The functional requirements gave each screen a purpose. The workshop prototypes made the decisions and state changes concrete enough to review.',
          vi: 'Yêu cầu chức năng xác định mục đích của từng màn hình. Prototype workshop cụ thể hoá quyết định thiết kế và các bước chuyển trạng thái để rà soát.'
        },
        steps: [
          {
            title: { en: 'Define the operator tasks', vi: 'Xác định tác vụ điều hành' },
            detail: { en: 'Identify the context operators need to locate an alert, inspect a device, and decide what to verify.', vi: 'Xác định thông tin cần có để định vị cảnh báo, xem thiết bị và quyết định nội dung cần xác minh.' },
            artifact: { en: 'Functional requirements and workflow', vi: 'Yêu cầu chức năng và luồng nghiệp vụ' }
          },
          {
            title: { en: 'Organise the views', vi: 'Tổ chức các góc nhìn' },
            detail: { en: 'Give the wall overview, subsystem schematic, and detail panel clear roles while keeping the location recognisable.', vi: 'Phân vai trò cho màn hình lớn, sơ đồ phân hệ và bảng chi tiết, đồng thời giữ vị trí dễ nhận biết.' },
            artifact: { en: 'Navigation variants and map views', vi: 'Biến thể điều hướng và góc nhìn bản đồ' }
          },
          {
            title: { en: 'Prototype the state changes', vi: 'Dựng prototype chuyển trạng thái' },
            detail: { en: 'Walk through incident verification, plan preview, and archiving to see what information carries forward at each step.', vi: 'Đi qua xác minh, xem trước phương án và lưu hồ sơ để rà thông tin cần giữ qua từng bước.' },
            artifact: { en: 'Incident and equipment prototypes', vi: 'Prototype sự cố và chi tiết thiết bị' }
          },
          {
            title: { en: 'Document for handoff', vi: 'Đặc tả để bàn giao' },
            detail: { en: 'Record the shared patterns and screen details so engineering can trace UI decisions back to the operator tasks.', vi: 'Ghi lại mẫu dùng chung và chi tiết màn hình để kỹ thuật đối chiếu quyết định giao diện với tác vụ điều hành.' },
            artifact: { en: 'Component library and handoff frames', vi: 'Thư viện component và frame bàn giao' }
          }
        ]
      },
      elements: [
        {
          id: 'signal',
          title: { en: 'Lane signal states', vi: 'Trạng thái tín hiệu làn' },
          detail: { en: 'Shape, colour, and labels show whether the signal is on, off, or faulty.', vi: 'Hình dạng, màu và nhãn cho biết tín hiệu đang bật, tắt hay lỗi.' }
        },
        {
          id: 'device',
          title: { en: 'Device detail panel', vi: 'Bảng chi tiết thiết bị' },
          detail: { en: 'The panel pairs each sample device’s status with its location.', vi: 'Bảng chi tiết hiển thị vị trí và trạng thái của thiết bị mẫu đang chọn.' },
          caseId: 'maps'
        },
        {
          id: 'plan',
          title: { en: 'Response plan preview', vi: 'Xem trước phương án ứng phó' },
          detail: { en: 'Review each example plan on its own, or compare both side by side.', vi: 'Xem riêng từng phương án mẫu hoặc đặt cả hai cạnh nhau để đối chiếu.' },
          caseId: 'incident', stepId: 'compare'
        }
      ],
      designDecisions: [
        {
          title: { en: 'Leave room for the map', vi: 'Dành chỗ cho bản đồ' },
          detail: {
            en: 'Expanded navigation keeps labels readable. Compact variants make room for the schematic, while subsystem icons identify each view.',
            vi: 'Điều hướng mở rộng giúp đọc nhãn. Bản thu gọn dành chỗ cho sơ đồ, còn biểu tượng theo phân hệ giúp nhận ra từng màn hình.'
          }
        },
        {
          title: { en: 'Keep location in view', vi: 'Giữ ngữ cảnh vị trí' },
          detail: {
            en: 'Zoom levels and filters reduce map clutter. Detail panels bring the selected item into focus while keeping the surrounding map in view.',
            vi: 'Mức thu phóng và bộ lọc giúp bản đồ bớt dày thông tin. Bảng chi tiết làm rõ mục được chọn và giữ bản đồ xung quanh trong tầm nhìn.'
          }
        },
        {
          title: { en: 'Distinguish status from interaction', vi: 'Phân biệt trạng thái và tương tác' },
          detail: {
            en: 'Pictograms and status markers represent equipment. Focus and disabled styles show which control has focus and which are unavailable.',
            vi: 'Ký hiệu và chỉ báo thể hiện thiết bị cùng trạng thái. Kiểu focus và vô hiệu hóa cho biết nút nào đang nhận focus và nút nào không dùng được.'
          }
        },
        {
          title: { en: 'Review each incident transition', vi: 'Rà từng bước chuyển của sự cố' },
          detail: {
            en: 'Prototypes cover creating, verifying, and closing an incident. A response-plan preview shows current and proposed actions for review.',
            vi: 'Prototype mô tả bước tạo, xác minh và đóng sự cố. Bản xem trước phương án ứng phó hiển thị thao tác hiện tại và đề xuất để rà soát.'
          }
        }
      ],
      deliverables: [
        { en: 'Functional workflows', vi: 'Quy trình chức năng' },
        { en: 'Workshop prototypes', vi: 'Prototype workshop' },
        { en: 'Video wall overview', vi: 'Tổng quan cho màn hình lớn' },
        { en: 'Operator desk modules', vi: 'Module cho bàn điều hành' },
        { en: 'Sign and signal library', vi: 'Thư viện bảng biển, tín hiệu' },
        { en: 'System maps', vi: 'Bản đồ hệ thống' },
        { en: 'Incident response flows', vi: 'Luồng ứng phó sự cố' },
        { en: 'Design system', vi: 'Design system' },
        { en: 'Accessibility guidance', vi: 'Hướng dẫn accessibility' },
        { en: 'System documentation', vi: 'Tài liệu hệ thống' }
      ],
      outcomes: [
        {
          en: 'Workshop prototypes made map navigation, equipment details, and incident steps concrete enough for review.',
          vi: 'Prototype workshop cụ thể hóa điều hướng bản đồ, chi tiết thiết bị và từng bước xử lý sự cố để đội dự án rà soát.'
        },
        {
          en: 'A shared component library documented navigation, symbols, and states for reuse across operator views.',
          vi: 'Thư viện component ghi lại điều hướng, ký hiệu và trạng thái để dùng lại giữa các màn hình điều hành.'
        },
        {
          en: 'Handoff frames and functional documentation gave engineering and delivery a reference to review.',
          vi: 'Frame bàn giao và tài liệu chức năng tạo đầu mối để đội kỹ thuật và triển khai đối chiếu.'
        }
      ],
      disclosure: {
        en: 'Project facts come from public announcements. The interface examples, walkthrough, and diagrams use fictional layouts and records.',
        vi: 'Thông tin dự án lấy từ thông báo công khai. Giao diện mô phỏng, luồng tương tác và sơ đồ dùng bố cục và dữ liệu giả định.'
      }
    },
    {
      slug: 'sme-transformation',
      title: { en: 'Thanh Hoa SME Digital Transformation', vi: 'Chuyển đổi số cho SME tại Thanh Hoá' },
      shortTitle: 'SME digital transformation',
      timeframe: { en: '2025 — Present', vi: '2025 — Hiện tại' },
      role: 'Digital Transformation Consultant · Business Analyst',
      disciplines: ['analysis', 'ai', 'design'],
      visual: 'journey',
      summary: {
        en: 'Digital experience and operations work for local hospitality, tourism, media, and service businesses in Thanh Hoa.',
        vi: 'Công việc về trải nghiệm số và vận hành cho các doanh nghiệp lưu trú, du lịch, truyền thông và dịch vụ tại Thanh Hoá.'
      },
      // Để trống: điền vào thì trang tự hiện. Cấu trúc mẫu xem dự án `western-harbour` và docs/DATA-MODEL.md
      facts: [],
      parties: [],
      sources: [],
      scenario: {
        title: { en: '', vi: '' },
        lead: { en: '', vi: '' },
        cases: [],
        caption: { en: '', vi: '' }
      },
      // Hai bài toán mở đầu case study: nhãn của từng dòng nằm ở `case.biz.*` và `case.uxp.*` trong i18n.js
      business: {
        text: {
          en: 'Small hospitality, tourism, media, and service businesses in Thanh Hoa ran on fragmented customer touchpoints and manual operations. They needed practical steps toward digital workflows, not one large system from day one.',
          vi: 'Các doanh nghiệp nhỏ về lưu trú, du lịch, truyền thông và dịch vụ tại Thanh Hoá vận hành với điểm chạm khách hàng rời rạc và quy trình thủ công. Họ cần những bước khả thi để số hoá dần, không phải một hệ thống lớn ngay từ đầu.'
        },
        context: { en: 'Local small and medium businesses in hospitality, tourism, media, and services.', vi: 'Các doanh nghiệp nhỏ và vừa tại địa phương, ngành lưu trú, du lịch, truyền thông và dịch vụ.' },
        goal: { en: 'Clearer customer journeys, digital workflows, and reporting that supports management decisions.', vi: 'Hành trình khách hàng rõ hơn, quy trình số và báo cáo phục vụ quyết định của người quản lý.' },
        constraint: { en: 'Roadmaps had to be practical enough for a small business to adopt step by step.', vi: 'Lộ trình phải đủ thực tế để một doanh nghiệp nhỏ áp dụng được từng bước.' }
      },
      ux: {
        text: {
          en: 'Customers met each business through disconnected channels, while staff handled much of the service by hand. The work had to connect the customer-facing experience with the operations behind it.',
          vi: 'Khách hàng gặp doanh nghiệp qua những kênh rời rạc, còn nhân viên xử lý phần lớn dịch vụ bằng tay. Công việc cần nối trải nghiệm phía khách hàng với phần vận hành nằm phía sau.'
        },
        users: { en: 'Customers of local businesses, and the owners and staff who serve them.', vi: 'Khách của doanh nghiệp địa phương, cùng chủ và nhân viên phục vụ họ.' },
        task: { en: 'Find and use a service. On the business side: run that service and see how it performs.', vi: 'Tìm và dùng dịch vụ. Phía doanh nghiệp: vận hành dịch vụ đó và nắm được kết quả.' },
        friction: { en: 'Fragmented touchpoints, with manual steps filling the gaps between them.', vi: 'Điểm chạm rời rạc, có các bước thủ công chen vào giữa.' }
      },
      contributions: [
        {
          en: 'Analyzed customer journeys, service workflows, and operational processes across several SME contexts.',
          vi: 'Phân tích hành trình khách hàng, quy trình dịch vụ và quy trình vận hành ở nhiều bối cảnh SME.'
        },
        {
          en: 'Designed website structures, digital touchpoints, reporting dashboards, and implementation roadmaps.',
          vi: 'Thiết kế cấu trúc website, các điểm chạm số, dashboard báo cáo và lộ trình triển khai từng bước.'
        },
        {
          en: 'Identified practical opportunities for CRM, automation, AI-assisted operations, and future SaaS adoption.',
          vi: 'Xác định cơ hội thực tế cho CRM, tự động hoá, vận hành có AI hỗ trợ và việc áp dụng SaaS về sau.'
        },
        {
          en: 'Coordinated implementation activities between business owners and delivery teams.',
          vi: 'Điều phối các hoạt động triển khai giữa chủ doanh nghiệp và đội ngũ thực hiện.'
        },
        {
          en: 'Applied AI-assisted development and automation concepts to improve delivery speed and operational efficiency.',
          vi: 'Áp dụng phát triển có AI hỗ trợ và các ý tưởng tự động hoá để tăng tốc độ triển khai và hiệu quả vận hành.'
        }
      ],
      deliverables: [
        { en: 'Customer journey', vi: 'Hành trình khách hàng' },
        { en: 'Service workflow', vi: 'Quy trình dịch vụ' },
        { en: 'Website structure', vi: 'Cấu trúc website' },
        { en: 'Digital roadmap', vi: 'Lộ trình số hoá' },
        { en: 'Automation opportunity map', vi: 'Bản đồ cơ hội tự động hoá' },
        { en: 'Reporting concept', vi: 'Ý tưởng báo cáo' }
      ],
      outcomes: [
        {
          en: 'Turned broad digital-transformation goals into prioritized, actionable initiatives.',
          vi: 'Biến mục tiêu chuyển đổi số chung chung thành sáng kiến có ưu tiên, làm được ngay.'
        },
        {
          en: 'Connected customer-facing experience with internal operational improvements.',
          vi: 'Kết nối trải nghiệm phía khách hàng với cải tiến vận hành nội bộ.'
        },
        {
          en: 'Created a foundation for CRM, automation, and future SaaS adoption.',
          vi: 'Tạo nền tảng cho CRM, tự động hoá và việc áp dụng SaaS về sau.'
        }
      ],
      disclosure: {
        en: 'Client names and operational details are grouped and generalized for privacy.',
        vi: 'Tên khách hàng và chi tiết vận hành được gộp lại và nói khái quát để bảo vệ quyền riêng tư.'
      }
    },
    {
      slug: 'tribe-fintech',
      title: 'Tribe Fintech Integration',
      shortTitle: 'Fintech API integration',
      timeframe: { en: 'Apr 2022 — Apr 2023', vi: '04/2022 — 04/2023' },
      role: 'Business Analyst · UX Consultant',
      disciplines: ['analysis', 'systems'],
      visual: 'api',
      summary: {
        en: 'Business and technical analysis for third-party API integrations, feature feasibility, and delivery documentation in a fintech product context.',
        vi: 'Phân tích nghiệp vụ và kỹ thuật cho tích hợp API bên thứ ba, đánh giá tính khả thi của tính năng và tài liệu triển khai trong bối cảnh sản phẩm fintech.'
      },
      // Để trống: điền vào thì trang tự hiện. Cấu trúc mẫu xem dự án `western-harbour` và docs/DATA-MODEL.md
      facts: [],
      parties: [],
      sources: [],
      scenario: {
        title: { en: '', vi: '' },
        lead: { en: '', vi: '' },
        cases: [],
        caption: { en: '', vi: '' }
      },
      // Hai bài toán mở đầu case study: nhãn của từng dòng nằm ở `case.biz.*` và `case.uxp.*` trong i18n.js
      business: {
        text: {
          en: 'A fintech product relied on third-party APIs for new features. Before committing to build, the team needed to know what each API could do, which integration model fit, and what risks came with it.',
          vi: 'Một sản phẩm fintech dựa vào API bên thứ ba để làm tính năng mới. Trước khi cam kết xây dựng, đội dự án cần biết mỗi API làm được gì, mô hình tích hợp nào phù hợp và rủi ro nào đi kèm.'
        },
        context: { en: 'A fintech product extending its features through third-party API integrations.', vi: 'Một sản phẩm fintech mở rộng tính năng thông qua tích hợp API bên thứ ba.' },
        goal: { en: 'Decide which features are feasible and how to integrate them, with the risks known in advance.', vi: 'Quyết định tính năng nào khả thi và tích hợp ra sao, với rủi ro được biết từ trước.' },
        constraint: { en: 'Capabilities and limits set by the API providers, outside the team\'s control.', vi: 'Khả năng và giới hạn do bên cung cấp API đặt ra, ngoài tầm của đội.' }
      },
      ux: {
        text: {
          en: 'API capabilities and limits shape what a user can do in the product. They had to be translated into workflows that make sense to users and requirements that developers can build from.',
          vi: 'Khả năng và giới hạn của API quyết định người dùng làm được gì trong sản phẩm. Chúng phải được chuyển thành quy trình hợp lý với người dùng và yêu cầu mà developer xây dựng được.'
        },
        users: { en: 'Stakeholders and developers who act on the analysis, and the product\'s end users.', vi: 'Các bên liên quan và developer dùng kết quả phân tích, cùng người dùng cuối của sản phẩm.' },
        task: { en: 'Agree on scope, then build integrations from clear requirements.', vi: 'Thống nhất phạm vi, rồi xây phần tích hợp từ yêu cầu và tài liệu rõ ràng.' },
        friction: { en: 'Technical constraints hard to see from the product side, and unclear documentation.', vi: 'Ràng buộc kỹ thuật khó nhìn thấy từ phía sản phẩm, và tài liệu cần rõ ràng hơn.' }
      },
      contributions: [
        {
          en: 'Evaluated third-party APIs, integration models, business workflows, and feature feasibility.',
          vi: 'Đánh giá API bên thứ ba, mô hình tích hợp, quy trình nghiệp vụ và tính khả thi của tính năng.'
        },
        {
          en: 'Defined functional requirements, integration approaches, and supporting technical documentation.',
          vi: 'Xác định các yêu cầu chức năng, phương án tích hợp và bộ tài liệu kỹ thuật đi kèm.'
        },
        {
          en: 'Conducted risk analysis for new features and supported stakeholder review.',
          vi: 'Phân tích rủi ro cho tính năng mới và hỗ trợ các buổi review với các bên liên quan.'
        },
        {
          en: 'Worked with developers to clarify customized API workflows and delivery considerations.',
          vi: 'Làm việc với lập trình viên để làm rõ các luồng API tuỳ biến và những điểm cần lưu ý khi triển khai.'
        }
      ],
      deliverables: [
        { en: 'API assessment', vi: 'Đánh giá API' },
        { en: 'Integration workflow', vi: 'Quy trình tích hợp' },
        { en: 'Functional requirements', vi: 'Yêu cầu chức năng' },
        { en: 'Risk considerations', vi: 'Các cân nhắc rủi ro' },
        { en: 'Stakeholder review material', vi: 'Tài liệu review cho các bên liên quan' }
      ],
      outcomes: [
        {
          en: 'Improved clarity around integration feasibility and technical dependencies.',
          vi: 'Làm rõ hơn tính khả thi của việc tích hợp và các phụ thuộc kỹ thuật.'
        },
        {
          en: 'Provided a structured basis for implementation and stakeholder review.',
          vi: 'Cung cấp cơ sở có cấu trúc cho việc triển khai và review với các bên liên quan.'
        },
        {
          en: 'Reduced ambiguity between product requirements and third-party API behavior.',
          vi: 'Giảm bớt sự mơ hồ giữa yêu cầu sản phẩm và hành vi thực tế của API bên thứ ba.'
        }
      ],
      disclosure: {
        en: 'Summary only. Vendor details and internal integration documentation are left out.',
        vi: 'Chỉ là bản tóm tắt. Thông tin nhà cung cấp và tài liệu tích hợp nội bộ không được đưa lên.'
      }
    }
  ],
  experience: [
    {
      period: { en: '2024 — Present', vi: '2024 — Hiện tại' },
      title: 'UX/UI Design Lead · Product Consultant · Business Analyst',
      organization: 'EGS Software · BeeTrade Technologies',
      summary: {
        en: 'Leading product design and business analysis for AI-enabled, enterprise, fintech, and realtime dashboard products.',
        vi: 'Dẫn dắt thiết kế sản phẩm và phân tích nghiệp vụ cho các sản phẩm ứng dụng AI, doanh nghiệp, fintech và dashboard thời gian thực.'
      }
    },
    {
      period: { en: '2022 — Present', vi: '2022 — Hiện tại' },
      title: {
        en: 'Independent Product & Digital Transformation Consultant',
        vi: 'Chuyên gia tư vấn độc lập về sản phẩm & chuyển đổi số'
      },
      organization: {
        en: 'Selected enterprise and SME engagements',
        vi: 'Một số dự án với doanh nghiệp lớn và SME'
      },
      summary: {
        en: 'Consulting on workflow analysis, monitoring dashboards, digital touchpoints, solution framing, and AI-assisted delivery.',
        vi: 'Tư vấn về phân tích quy trình, dashboard giám sát, điểm chạm số, định hình giải pháp và triển khai có AI hỗ trợ.'
      }
    },
    {
      period: '2022 — 2024',
      title: 'UX/UI Designer · Business Analyst',
      organization: 'VINOVA · VMO Holding',
      summary: {
        en: 'Delivered end-to-end web and mobile UX, workflows, requirements, prototypes, design systems, and Agile delivery documentation.',
        vi: 'Thực hiện trọn vẹn UX web và mobile, quy trình, yêu cầu, prototype, design system và tài liệu triển khai theo Agile.'
      }
    },
    {
      period: '2020 — 2022',
      title: 'UX/UI Designer',
      organization: 'Antien.vn · ProX Global · ITS Global',
      summary: {
        en: 'Designed responsive interfaces, dashboards, landing pages, operational workflows, and reusable visual assets.',
        vi: 'Thiết kế giao diện responsive, dashboard, landing page, quy trình vận hành và bộ tài sản hình ảnh dùng lại được.'
      }
    }
  ],
  education: [
    { en: 'FPT International Academy — Information Technology', vi: 'FPT International Academy — Công nghệ thông tin' },
    { en: 'National Economics University — Business Administration', vi: 'Đại học Kinh tế Quốc dân — Quản trị kinh doanh' },
    { en: 'Arena Multimedia — Communication Design', vi: 'Arena Multimedia — Thiết kế truyền thông' }
  ],
  certifications: [
    'International Programmer — Aptech',
    'Google UX Design — Coursera',
    'Business Analysis and Process Management — Coursera'
  ],
  tools: ['Figma', 'FigJam', 'Jira', 'Confluence', 'Postman', 'SQL', 'Excel', 'GitHub', 'Cursor', 'Claude', 'ChatGPT', 'Photoshop', 'Illustrator'],
  activities: [
    { en: 'Founder & President — VMO Music Club', vi: 'Sáng lập & Chủ nhiệm — VMO Music Club' },
    { en: 'Volunteer — PMI Vietnam Chapter, Event Committee', vi: 'Tình nguyện viên — PMI Vietnam Chapter, Ban sự kiện' },
    { en: 'Aptech Full Scholarship Recipient', vi: 'Học bổng toàn phần Aptech' }
  ]
};
