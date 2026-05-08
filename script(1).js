document.addEventListener("DOMContentLoaded", () => {
    
    // Data definition based on requirements
    const roomsData = [
        { name: "D8 101", type: "Ruang Kelas", status: "Kosong", time: "07.00–09.35" },
        { name: "D8 103", type: "Ruang Kelas", status: "Kosong", time: "07.00–09.35" },
        { name: "D8 210", type: "Ruang Kelas", status: "Terpakai", time: "07.00–09.35" },
        { name: "D8 305", type: "Ruang Kelas", status: "Kosong", time: "07.00–09.35" },
        { name: "D11 203", type: "Ruang Kelas", status: "Terpakai", time: "07.00–09.35" },
        { name: "D12 401", type: "Ruang Kelas", status: "Kosong", time: "07.00–09.35" }
    ];

    const allRoomsContainer = document.getElementById("all-rooms-container");
    const emptyRoomsContainer = document.getElementById("empty-rooms-container");

    // Reusable component function for room cards
    function createRoomCard(room, isHighlight = false) {
        const isKosong = room.status === "Kosong";
        
        // Dynamic classes based on status
        const badgeBg = isKosong ? "bg-green-100" : "bg-red-100";
        const badgeText = isKosong ? "text-green-700" : "text-red-700";
        const cardBg = isHighlight ? "bg-blue-50/30" : "bg-white";

        return `
            <div class="${cardBg} border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-all flex flex-col justify-between h-28">
                <div class="flex justify-between items-start">
                    <div>
                        <p class="text-[11px] text-slate-500 font-medium mb-0.5">${room.type}</p>
                        <h4 class="text-base font-bold text-slate-800 leading-tight">${room.name}</h4>
                    </div>
                    <span class="text-[11px] px-2.5 py-1 rounded-md font-semibold ${badgeBg} ${badgeText}">
                        ${room.status}
                    </span>
                </div>
                <div class="text-[13px] text-slate-600 font-medium mt-auto">
                    ${room.time}
                </div>
            </div>
        `;
    }

    // Render logic
    function renderDashboard() {
        // 1. Render all rooms in main container
        allRoomsContainer.innerHTML = roomsData
            .map(room => createRoomCard(room))
            .join('');

        // 2. Filter empty rooms and render in the bottom section
        const emptyRooms = roomsData.filter(room => room.status === "Kosong");
        emptyRoomsContainer.innerHTML = emptyRooms
            .map(room => createRoomCard(room, true))
            .join('');
    }

    // Initialize
    renderDashboard();
});