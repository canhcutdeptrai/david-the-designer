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
      challenge: {
        en: 'Bring multiple high-density trading workflows into a coherent product experience while keeping business logic, interface behavior, and implementation aligned.',
        vi: 'Đưa nhiều quy trình giao dịch dày đặc thông tin về một trải nghiệm thống nhất, mà vẫn giữ logic nghiệp vụ, hành vi giao diện và phần triển khai khớp nhau.'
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
      summary: {
        en: 'HMI and operator workflows for the control system of Sydney\'s twin 6.5 km Western Harbour Tunnel, with strict governance, accessibility, and audit needs.',
        vi: 'Giao diện HMI và quy trình vận hành cho hệ thống điều khiển hầm đôi Western Harbour dài 6,5 km ở Sydney, với yêu cầu chặt về quản trị, accessibility và kiểm toán.'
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
      // Mục "Thực tế": các mảng việc do chủ portfolio mô tả; sơ đồ là MINH HOẠ, không phải dữ liệu hay màn hình dự án
      scenario: {
        title: { en: 'One control room, five design problems.', vi: 'Một phòng điều khiển, năm bài toán thiết kế.' },
        lead: {
          en: 'The main areas of the design work, each with a schematic drawn for this page. They show the kind of problem handled, not the delivered screens.',
          vi: 'Các mảng chính của phần thiết kế, mỗi mảng kèm một sơ đồ vẽ riêng cho trang này. Chúng cho thấy kiểu bài toán đã xử lý, không phải màn hình bàn giao.'
        },
        caption: {
          en: 'Illustrative schematics. Layouts, zones, devices, and values are invented for this page and are not project data.',
          vi: 'Sơ đồ minh hoạ. Bố cục, phân vùng, thiết bị và giá trị được dựng riêng cho trang này, không phải dữ liệu dự án.'
        },
        cases: [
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
            title: { en: 'One tunnel, a separate map for each system.', vi: 'Một đường hầm, mỗi hệ thống một bản đồ.' },
            text: {
              en: 'Ventilation, lighting, power, water, and the other automated equipment each get their own map. All share one tunnel base, so a position means the same thing on every map.',
              vi: 'Thông gió, chiếu sáng, điện, nước và các thiết bị tự động khác đều có bản đồ riêng. Tất cả dùng chung một nền đường hầm, nên một vị trí có cùng ý nghĩa trên mọi bản đồ.'
            },
            alt: {
              en: 'A twin tunnel with six zones. Buttons switch the devices shown: fans, lights, power, water, or other equipment.',
              vi: 'Hầm đôi chia sáu vùng. Các nút đổi nhóm thiết bị đang hiện: quạt, đèn, điện, nước hoặc thiết bị khác.'
            },
            layers: [
              { id: 'vent', label: { en: 'Ventilation', vi: 'Thông gió' }, note: { en: 'Jet fans and airflow direction · amber: needs attention', vi: 'Quạt phản lực và hướng gió · màu cam: cần chú ý' } },
              { id: 'light', label: { en: 'Lighting', vi: 'Chiếu sáng' }, note: { en: 'Luminaires · brighter in the zones next to the portals', vi: 'Dãy đèn · sáng hơn ở các vùng gần cửa hầm' } },
              { id: 'power', label: { en: 'Power', vi: 'Điện' }, note: { en: 'Substations, feeder cable, and distribution points', vi: 'Trạm biến áp, tuyến cáp và điểm phân phối' } },
              { id: 'water', label: { en: 'Water', vi: 'Nước' }, note: { en: 'Fire main with hydrants · P: drainage pump', vi: 'Ống chữa cháy và họng nước · P: bơm thoát nước' } },
              { id: 'other', label: { en: 'Other equipment', vi: 'Thiết bị khác' }, note: { en: 'Entry barriers and cross-passage doors · amber: door open', vi: 'Thanh chắn cửa vào và cửa ngách · màu cam: cửa đang mở' } }
            ],
            points: [
              { en: 'A shared base: tubes, zones, and direction never move.', vi: 'Nền chung: ống hầm, phân vùng và hướng xe không đổi.' },
              { en: 'Each map shows only its own devices and their current state.', vi: 'Mỗi bản đồ chỉ hiện thiết bị của mình và trạng thái hiện tại.' },
              { en: 'Devices are controlled from the map they appear on.', vi: 'Thiết bị được điều khiển ngay trên bản đồ chứa nó.' }
            ]
          },
          {
            id: 'incident',
            visual: 'incident',
            name: { en: 'Incidents', vi: 'Sự cố' },
            title: { en: 'Unexpected incidents, handled in one view.', vi: 'Sự cố bất ngờ, xử lý trong một màn hình.' },
            text: {
              en: 'Control workflows cover the events nobody schedules, such as a stationary vehicle, a blocked lane, or a fire. The example here follows one from the first alarm to the audit record.',
              vi: 'Các nghiệp vụ điều khiển bao quát những việc không ai lên lịch, như xe dừng, làn bị chặn hay hoả hoạn. Ví dụ ở đây đi theo một sự cố từ cảnh báo đầu tiên đến bản ghi kiểm toán.'
            },
            alt: {
              en: 'Schematic of a twin tunnel with six zones. A stopped vehicle sits in lane 2 of the southbound tube; the lane is closed upstream and the speed limit is lowered to 60.',
              vi: 'Sơ đồ hầm đôi chia sáu vùng. Một xe dừng ở làn 2 của ống hầm hướng nam; làn này được đóng phía trước và tốc độ giới hạn hạ xuống 60.'
            },
            status: [
              { tone: 'alert', label: { en: 'Lane 2 southbound', vi: 'Làn 2 hướng nam' }, value: { en: 'Closed upstream', vi: 'Đã đóng phía trước' } },
              { tone: 'ok', label: { en: 'Ventilation', vi: 'Thông gió' }, value: { en: 'Normal', vi: 'Bình thường' } },
              { tone: 'ok', label: { en: 'Lighting', vi: 'Chiếu sáng' }, value: { en: 'Normal', vi: 'Bình thường' } }
            ],
            steps: [
              { name: { en: 'Detect', vi: 'Phát hiện' }, text: { en: 'A stopped vehicle is flagged in lane 2. The alarm lands on the tunnel overview with its exact location.', vi: 'Một xe dừng được phát hiện ở làn 2. Cảnh báo hiện trên sơ đồ tổng quan của hầm, kèm đúng vị trí.' } },
              { name: { en: 'Assess', vi: 'Đánh giá' }, text: { en: 'The operator opens the incident and sees the affected zone and the matching response plan side by side.', vi: 'Điều hành viên mở sự cố và thấy vùng bị ảnh hưởng cùng kịch bản ứng phó tương ứng nằm cạnh nhau.' } },
              { name: { en: 'Respond', vi: 'Ứng phó' }, text: { en: 'The plan closes the lane upstream and lowers the speed limit. The operator confirms each step.', vi: 'Kịch bản đóng làn phía trước và hạ tốc độ giới hạn. Điều hành viên xác nhận từng bước một.' } },
              { name: { en: 'Coordinate', vi: 'Phối hợp' }, text: { en: 'Ventilation and lighting status stay visible in the same view, so nothing requires switching applications.', vi: 'Trạng thái thông gió và chiếu sáng vẫn hiện trong cùng màn hình, nên không phải chuyển sang ứng dụng khác.' } },
              { name: { en: 'Record', vi: 'Ghi nhận' }, text: { en: 'Each action is time-stamped, ready for the incident report and a later audit.', vi: 'Mỗi thao tác được ghi kèm thời điểm, sẵn cho báo cáo sự cố và kiểm toán sau này.' } }
            ]
          },
          {
            id: 'network',
            visual: 'network',
            name: { en: 'Whole system', vi: 'Toàn hệ thống' },
            title: { en: 'One system runs every device in the tunnel.', vi: 'Một hệ thống quản trị mọi thiết bị trong hầm.' },
            text: {
              en: 'Yunex OMCS manages every device in the tunnel\'s operation and can change its state: cameras, power, water, ventilation, the pedestrian tunnel, emergency equipment. Adjoining traffic systems sit in the same picture.',
              vi: 'Yunex OMCS quản trị và có thể thay đổi mọi thiết bị trong hệ thống vận hành của hầm: camera, điện, nước, thông gió, hầm đi bộ, thiết bị khẩn cấp. Các hệ thống giao thông phụ trợ nối với hầm cũng nằm trong cùng bức tranh.'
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
              { en: 'Every device group is reached the same way, in one interface.', vi: 'Mọi nhóm thiết bị mở theo cùng một cách, trong một giao diện.' },
              { en: 'State is shown before a change, and each change is confirmed.', vi: 'Trạng thái hiện trước khi đổi, thay đổi nào cũng cần xác nhận.' },
              { en: 'A clear line between what is controlled and what is view-only.', vi: 'Ranh giới rõ giữa phần được điều khiển và phần chỉ để xem.' }
            ]
          }
        ]
      },
      challenge: {
        en: 'Operators run the whole tunnel from one application that integrates its sub-systems. Traffic standards and control-room procedures had to become requirements and HMI screens that stay legible while an incident unfolds.',
        vi: 'Điều hành viên vận hành cả đường hầm từ một ứng dụng tích hợp các hệ thống con. Tiêu chuẩn giao thông và quy trình phòng điều khiển phải trở thành yêu cầu và màn hình HMI vẫn dễ đọc khi sự cố đang diễn ra.'
      },
      contributions: [
        {
          en: 'Converted operational standards into functional requirements, workflows, and implementation-ready documentation.',
          vi: 'Chuyển tiêu chuẩn vận hành thành yêu cầu chức năng, quy trình và tài liệu sẵn sàng triển khai.'
        },
        {
          en: 'Designed the overview for the control room\'s video wall and adapted each module for smaller operator screens.',
          vi: 'Thiết kế tổng quan cho màn hình ghép lớn của phòng điều khiển và chỉnh từng module cho màn hình nhỏ hơn.'
        },
        {
          en: 'Designed the system of signs and signals shown on the interface, with their states.',
          vi: 'Thiết kế hệ thống bảng biển và tín hiệu hiển thị trên giao diện, kèm các trạng thái.'
        },
        {
          en: 'Designed separate maps for ventilation, lighting, power, water, and other automated tunnel equipment.',
          vi: 'Thiết kế các bản đồ riêng cho thông gió, chiếu sáng, điện, nước và những thiết bị tự động khác trong hầm.'
        },
        {
          en: 'Designed control workflows for unexpected incidents and for the adjoining traffic systems connected to the tunnel.',
          vi: 'Thiết kế nghiệp vụ điều khiển cho sự cố bất ngờ và cho các hệ thống giao thông phụ trợ nối trực tiếp với hầm.'
        },
        {
          en: 'Coordinated requirements across operational, engineering, and delivery stakeholders.',
          vi: 'Điều phối yêu cầu giữa các bên liên quan ở mảng vận hành, kỹ thuật và triển khai.'
        },
        {
          en: 'Applied usability, information hierarchy, accessibility, ISO, and WCAG considerations to interface decisions.',
          vi: 'Áp dụng các cân nhắc về tính khả dụng, phân cấp thông tin, accessibility, ISO và WCAG vào quyết định giao diện.'
        },
        {
          en: 'Built the Yunex OMCS design system: design standards, components, and interface documentation.',
          vi: 'Xây dựng design system của Yunex OMCS: chuẩn thiết kế, component và tài liệu giao diện.'
        },
        {
          en: 'Maintained documentation supporting governance and audit activities.',
          vi: 'Duy trì tài liệu phục vụ hoạt động quản trị và kiểm toán.'
        }
      ],
      deliverables: [
        { en: 'Functional workflows', vi: 'Quy trình chức năng' },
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
          en: 'Created a clearer bridge between operational standards and implementable system behavior.',
          vi: 'Tạo cầu nối rõ ràng hơn giữa tiêu chuẩn vận hành và hành vi hệ thống có thể triển khai.'
        },
        {
          en: 'Supported consistent monitoring workflows across a complex realtime environment.',
          vi: 'Hỗ trợ quy trình giám sát nhất quán trong một môi trường thời gian thực phức tạp.'
        },
        {
          en: 'Produced structured documentation for stakeholder review and audit support.',
          vi: 'Tạo bộ tài liệu có cấu trúc cho các bên liên quan review và phục vụ kiểm toán.'
        }
      ],
      disclosure: {
        en: 'Project facts come from public announcements. Operational screens and infrastructure-sensitive details are not shown, and the schematics are illustrative.',
        vi: 'Thông tin dự án lấy từ các thông báo công khai. Màn hình vận hành và chi tiết nhạy cảm về hạ tầng không được hiển thị, còn các sơ đồ chỉ là minh hoạ.'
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
      challenge: {
        en: 'Help small businesses move from fragmented customer touchpoints and manual operations toward clearer journeys, digital workflows, and practical adoption roadmaps.',
        vi: 'Giúp các doanh nghiệp nhỏ chuyển từ những điểm chạm khách hàng rời rạc và vận hành thủ công sang hành trình rõ ràng hơn, quy trình số và lộ trình áp dụng khả thi.'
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
      challenge: {
        en: 'Translate third-party API capabilities and constraints into viable product workflows, integration requirements, and stakeholder decisions.',
        vi: 'Chuyển khả năng và giới hạn của API bên thứ ba thành quy trình sản phẩm khả thi, yêu cầu tích hợp và quyết định cho các bên liên quan.'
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
