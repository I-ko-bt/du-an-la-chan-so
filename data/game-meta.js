(function (root) {
    'use strict';
    root.GameMeta = {
        stations: [...Array(5)].map((_, i) => ({ x: -5.7, z: 9 - i * 5 })).concat(
            [...Array(5)].map((_, i) => ({ x: 5.7, z: -11 + i * 5 }))
        ),
        stationNames: [
            'Việc làm', 'Giả danh', 'Quà tặng', 'Tin khẩn', 'Video giả',
            'Không một mình', 'Cuộc thi giả', 'Mã QR', 'OTP', 'Tài khoản'
        ],
        stationColors: [
            '#E6A453', '#639ED7', '#C780A7', '#76AE9D', '#927DC2',
            '#68AABD', '#C5A258', '#7696C4', '#82B29A', '#D09279'
        ],
        npcPoses: [
            { action: 'phone', mood: 'happy' },
            { action: 'shock', mood: 'shock' },
            { action: 'celebrate', mood: 'happy' },
            { action: 'phone', mood: 'sad' },
            { action: 'scratch', mood: 'shock' },
            { action: 'think', mood: 'sad' },
            { action: 'point', mood: 'happy' },
            { action: 'wallet', mood: 'shock' },
            { action: 'shrug', mood: 'shock' },
            { action: 'listen', mood: 'sad' }
        ]
    };
})(typeof globalThis !== 'undefined' ? globalThis : this);