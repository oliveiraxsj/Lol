--==============================================================
-- HOLLOW HUB v1.2 | PART 0/5
-- KEY AUTHENTICATION
-- API: RAILWAY
--==============================================================

do
    local Players = game:GetService("Players")
    local HttpService = game:GetService("HttpService")
    local TweenService = game:GetService("TweenService")

    local Player = Players.LocalPlayer
    local PlayerGui = Player:WaitForChild("PlayerGui")

    local API_URL =
        "https://lol-production-19025726.up.railway.app/v1/keys/validate"

    local Authorized = false
    local Checking = false

    -- Executor HTTP request
    local requestFunction =
        (syn and syn.request)
        or (http and http.request)
        or http_request
        or request

    -- Authentication interface
    local KeyGui = Instance.new("ScreenGui")
    KeyGui.Name = "HollowHubKeySystem"
    KeyGui.ResetOnSpawn = false
    KeyGui.IgnoreGuiInset = true
    KeyGui.DisplayOrder = 999
    KeyGui.Parent = PlayerGui

    local Background = Instance.new("Frame")
    Background.Size = UDim2.fromScale(1, 1)
    Background.BackgroundColor3 = Color3.fromRGB(3, 3, 5)
    Background.BorderSizePixel = 0
    Background.Parent = KeyGui

    local Panel = Instance.new("Frame")
    Panel.AnchorPoint = Vector2.new(0.5, 0.5)
    Panel.Position = UDim2.fromScale(0.5, 0.5)
    Panel.Size = UDim2.new(0.9, 0, 0, 250)
    Panel.BackgroundColor3 = Color3.fromRGB(13, 13, 17)
    Panel.BorderSizePixel = 0
    Panel.Parent = Background

    local PanelCorner = Instance.new("UICorner")
    PanelCorner.CornerRadius = UDim.new(0, 12)
    PanelCorner.Parent = Panel

    local PanelStroke = Instance.new("UIStroke")
    PanelStroke.Color = Color3.fromRGB(145, 145, 158)
    PanelStroke.Transparency = 0.35
    PanelStroke.Thickness = 1
    PanelStroke.Parent = Panel

    local Title = Instance.new("TextLabel")
    Title.Position = UDim2.fromOffset(15, 18)
    Title.Size = UDim2.new(1, -30, 0, 30)
    Title.BackgroundTransparency = 1
    Title.Text = "HOLLOW HUB"
    Title.TextColor3 = Color3.fromRGB(235, 235, 242)
    Title.Font = Enum.Font.GothamBlack
    Title.TextSize = 21
    Title.Parent = Panel

    local Subtitle = Instance.new("TextLabel")
    Subtitle.Position = UDim2.fromOffset(15, 52)
    Subtitle.Size = UDim2.new(1, -30, 0, 20)
    Subtitle.BackgroundTransparency = 1
    Subtitle.Text = "LICENSE AUTHENTICATION"
    Subtitle.TextColor3 = Color3.fromRGB(135, 135, 148)
    Subtitle.Font = Enum.Font.GothamMedium
    Subtitle.TextSize = 10
    Subtitle.Parent = Panel

    local KeyBox = Instance.new("TextBox")
    KeyBox.Position = UDim2.new(0.06, 0, 0, 95)
    KeyBox.Size = UDim2.new(0.88, 0, 0, 43)
    KeyBox.BackgroundColor3 = Color3.fromRGB(25, 25, 31)
    KeyBox.BorderSizePixel = 0
    KeyBox.PlaceholderText = "HOLLOW-XXXXXX-XXXXXX-XXXXXX"
    KeyBox.PlaceholderColor3 = Color3.fromRGB(110, 110, 120)
    KeyBox.Text = ""
    KeyBox.TextColor3 = Color3.fromRGB(240, 240, 245)
    KeyBox.Font = Enum.Font.Gotham
    KeyBox.TextSize = 12
    KeyBox.ClearTextOnFocus = false
    KeyBox.TextXAlignment = Enum.TextXAlignment.Center
    KeyBox.Parent = Panel

    local BoxCorner = Instance.new("UICorner")
    BoxCorner.CornerRadius = UDim.new(0, 7)
    BoxCorner.Parent = KeyBox

    local VerifyButton = Instance.new("TextButton")
    VerifyButton.Position = UDim2.new(0.06, 0, 0, 151)
    VerifyButton.Size = UDim2.new(0.88, 0, 0, 40)
    VerifyButton.BackgroundColor3 = Color3.fromRGB(190, 190, 200)
    VerifyButton.BorderSizePixel = 0
    VerifyButton.Text = "VERIFY KEY"
    VerifyButton.TextColor3 = Color3.fromRGB(10, 10, 13)
    VerifyButton.Font = Enum.Font.GothamBold
    VerifyButton.TextSize = 12
    VerifyButton.Parent = Panel

    local ButtonCorner = Instance.new("UICorner")
    ButtonCorner.CornerRadius = UDim.new(0, 7)
    ButtonCorner.Parent = VerifyButton

    local Status = Instance.new("TextLabel")
    Status.Position = UDim2.new(0.06, 0, 0, 201)
    Status.Size = UDim2.new(0.88, 0, 0, 25)
    Status.BackgroundTransparency = 1
    Status.Text = "Enter your license key"
    Status.TextColor3 = Color3.fromRGB(145, 145, 155)
    Status.Font = Enum.Font.Gotham
    Status.TextSize = 10
    Status.Parent = Panel

    local function SetStatus(message, color)
        Status.Text = message
        Status.TextColor3 = color
    end

    local function ValidateKey()
        if Checking or Authorized then
            return
        end

        local key = string.upper(
            string.gsub(KeyBox.Text, "%s+", "")
        )

        if not string.match(
            key,
            "^HOLLOW%-[A-F0-9]+%-[A-F0-9]+%-[A-F0-9]+$"
        ) then
            SetStatus(
                "Invalid key format",
                Color3.fromRGB(230, 90, 90)
            )
            return
        end

        if not requestFunction then
            SetStatus(
                "Executor HTTP request unavailable",
                Color3.fromRGB(230, 90, 90)
            )
            return
        end

        Checking = true
        VerifyButton.Text = "VERIFYING..."
        VerifyButton.Active = false

        SetStatus(
            "Connecting to authentication server...",
            Color3.fromRGB(180, 180, 190)
        )

        task.spawn(function()
            local success, response = pcall(function()
                return requestFunction({
                    Url = API_URL,
                    Method = "POST",
                    Headers = {
                        ["Content-Type"] = "application/json"
                    },
                    Body = HttpService:JSONEncode({
                        key = key,
                        userId = tostring(Player.UserId)
                    })
                })
            end)

            if not success then
                SetStatus(
                    "Connection failed. Try again.",
                    Color3.fromRGB(230, 90, 90)
                )
            else
                local decoded

                local decodeSuccess = pcall(function()
                    decoded = HttpService:JSONDecode(
                        response.Body or "{}"
                    )
                end)

                if decodeSuccess
                and decoded
                and decoded.valid == true then

                    Authorized = true

                    SetStatus(
                        "KEY ACCEPTED - LOADING HUB",
                        Color3.fromRGB(100, 220, 145)
                    )

                    task.wait(0.5)

                    KeyGui:Destroy()
                else
                    local message = "Key rejected"

                    if decodeSuccess
                    and decoded
                    and type(decoded.error) == "string" then
                        message = decoded.error
                    end

                    SetStatus(
                        message,
                        Color3.fromRGB(230, 90, 90)
                    )
                end
            end

            Checking = false

            if not Authorized and VerifyButton.Parent then
                VerifyButton.Text = "VERIFY KEY"
                VerifyButton.Active = true
            end
        end)
    end

    VerifyButton.Activated:Connect(ValidateKey)

    KeyBox.FocusLost:Connect(function(enterPressed)
        if enterPressed then
            ValidateKey()
        end
    end)

    repeat
        task.wait()
    until Authorized
end

--==============================================================
-- AUTHORIZED
-- CONTINUE WITH PART 1/5
--==============================================================

--==============================================================
-- HOLLOW HUB | PREMIUM EDITION
-- PART 1/5 - CORE / BLACK CHROME UI
-- ANDROID + DELTA
--==============================================================

--==============================================================
-- SERVICES
--==============================================================

local Players = game:GetService("Players")
local UIS = game:GetService("UserInputService")
local TweenService = game:GetService("TweenService")
local RunService = game:GetService("RunService")
local RS = game:GetService("ReplicatedStorage")
local Lighting = game:GetService("Lighting")
local HttpService = game:GetService("HttpService")
local TeleportService = game:GetService("TeleportService")

local Player = Players.LocalPlayer
local PlayerGui = Player:WaitForChild("PlayerGui")

--==============================================================
-- VERSION / ASSETS
--==============================================================

local HUB_NAME = "HOLLOW HUB"
local HUB_VERSION = "1.0 PREMIUM"

local LOGO_ID = "rbxassetid://93457156680563"
local BANNER_ID = "rbxassetid://110152294015701"

local SCRIPT_START_TIME = os.clock()

--==============================================================
-- BLACK CHROME THEME
--==============================================================

local Theme = {
    Background = Color3.fromRGB(4, 4, 6),
    Panel = Color3.fromRGB(10, 10, 13),
    PanelLight = Color3.fromRGB(17, 17, 21),
    PanelHover = Color3.fromRGB(27, 27, 33),

    Silver = Color3.fromRGB(145, 147, 158),
    SilverLight = Color3.fromRGB(220, 222, 230),
    Chrome = Color3.fromRGB(185, 188, 200),

    White = Color3.fromRGB(245, 245, 250),
    Muted = Color3.fromRGB(105, 107, 119),

    Green = Color3.fromRGB(100, 190, 140),
    Red = Color3.fromRGB(190, 65, 75),

    Border = Color3.fromRGB(48, 49, 59)
}

--==============================================================
-- CONNECTION MANAGER
--==============================================================

local Connections = {}
local HubClosed = false

local function TrackConnection(connection)
    table.insert(Connections, connection)
    return connection
end

local function CleanupConnections()
    for _, connection in ipairs(Connections) do
        if connection and connection.Connected then
            connection:Disconnect()
        end
    end

    table.clear(Connections)
end

--==============================================================
-- CONFIGURATION
--==============================================================

local CONFIG_FILE = "HollowHub_Config.json"

local ConfigAvailable =
    type(isfile) == "function"
    and type(readfile) == "function"
    and type(writefile) == "function"

local HubConfig = {
    Farms = {
        Orbs = false,
        Hoops = false,
        Gems = false,
        Rebirth = false
    },

    FPSBoost = false,
    Notifications = true
}

local function SaveConfig()
    if not ConfigAvailable then
        return false
    end

    local success = pcall(function()
        writefile(
            CONFIG_FILE,
            HttpService:JSONEncode(HubConfig)
        )
    end)

    return success
end

local function LoadConfig()
    if not ConfigAvailable then
        return
    end

    local success, data = pcall(function()
        if isfile(CONFIG_FILE) then
            return HttpService:JSONDecode(
                readfile(CONFIG_FILE)
            )
        end
    end)

    if not success or type(data) ~= "table" then
        return
    end

    if type(data.Farms) == "table" then
        for name in pairs(HubConfig.Farms) do
            if type(data.Farms[name]) == "boolean" then
                HubConfig.Farms[name] = data.Farms[name]
            end
        end
    end

    if type(data.FPSBoost) == "boolean" then
        HubConfig.FPSBoost = data.FPSBoost
    end

    if type(data.Notifications) == "boolean" then
        HubConfig.Notifications = data.Notifications
    end
end

LoadConfig()

--==============================================================
-- CLEAN OLD INTERFACES
--==============================================================

pcall(function()
    for _, name in ipairs({
        "HollowHub",
        "HollowHubFloating",
        "NegativeHub",
        "NegativeHubFloating"
    }) do
        local old = PlayerGui:FindFirstChild(name)

        if old then
            old:Destroy()
        end
    end
end)

--==============================================================
-- UI HELPERS
--==============================================================

local function Corner(object, radius)
    local corner = Instance.new("UICorner")
    corner.CornerRadius = UDim.new(0, radius or 8)
    corner.Parent = object
    return corner
end

local function Stroke(object, color, thickness, transparency)
    local stroke = Instance.new("UIStroke")
    stroke.Color = color or Theme.Border
    stroke.Thickness = thickness or 1
    stroke.Transparency = transparency or 0
    stroke.Parent = object
    return stroke
end

local function Gradient(object, firstColor, secondColor, rotation)
    local gradient = Instance.new("UIGradient")

    gradient.Color = ColorSequence.new({
        ColorSequenceKeypoint.new(0, firstColor),
        ColorSequenceKeypoint.new(1, secondColor)
    })

    gradient.Rotation = rotation or 0
    gradient.Parent = object

    return gradient
end

local function Tween(object, properties, duration, style, direction)
    local tween = TweenService:Create(
        object,
        TweenInfo.new(
            duration or 0.25,
            style or Enum.EasingStyle.Quad,
            direction or Enum.EasingDirection.Out
        ),
        properties
    )

    tween:Play()
    return tween
end

local function Label(parent, text, size, color, font)
    local label = Instance.new("TextLabel")

    label.Parent = parent
    label.BackgroundTransparency = 1
    label.Text = text or ""
    label.TextSize = size or 12
    label.TextColor3 = color or Theme.White
    label.Font = font or Enum.Font.Gotham
    label.TextXAlignment = Enum.TextXAlignment.Left
    label.TextYAlignment = Enum.TextYAlignment.Center

    return label
end

local function Create(className, parent, properties)
    local object = Instance.new(className)
    object.Parent = parent

    for property, value in pairs(properties or {}) do
        object[property] = value
    end

    return object
end

local function MakeButton(parent, text, height)
    local button = Instance.new("TextButton")

    button.Parent = parent
    button.Size = UDim2.new(1, 0, 0, height or 38)
    button.BackgroundColor3 = Theme.PanelLight
    button.BorderSizePixel = 0
    button.Text = text or "BUTTON"
    button.TextColor3 = Theme.SilverLight
    button.TextSize = 10
    button.Font = Enum.Font.GothamBold
    button.AutoButtonColor = false

    Corner(button, 8)
    Stroke(button, Theme.Border, 1, 0.15)

    TrackConnection(button.MouseEnter:Connect(function()
        Tween(button, {
            BackgroundColor3 = Theme.PanelHover
        }, 0.15)
    end))

    TrackConnection(button.MouseLeave:Connect(function()
        Tween(button, {
            BackgroundColor3 = Theme.PanelLight
        }, 0.15)
    end))

    return button
end

--==============================================================
-- SCREEN GUI
--==============================================================

local ScreenGui = Instance.new("ScreenGui")
ScreenGui.Name = "HollowHub"
ScreenGui.ResetOnSpawn = false
ScreenGui.IgnoreGuiInset = true
ScreenGui.DisplayOrder = 999
ScreenGui.ZIndexBehavior = Enum.ZIndexBehavior.Sibling
ScreenGui.Parent = PlayerGui

--==============================================================
-- NOTIFICATION HOLDER
--==============================================================

local NotificationHolder = Instance.new("Frame")
NotificationHolder.Name = "Notifications"
NotificationHolder.Parent = ScreenGui
NotificationHolder.AnchorPoint = Vector2.new(1, 0)
NotificationHolder.Position = UDim2.new(1, -12, 0, 12)
NotificationHolder.Size = UDim2.fromOffset(260, 300)
NotificationHolder.BackgroundTransparency = 1
NotificationHolder.ZIndex = 500

local NotificationLayout = Instance.new("UIListLayout")
NotificationLayout.Parent = NotificationHolder
NotificationLayout.Padding = UDim.new(0, 8)
NotificationLayout.HorizontalAlignment = Enum.HorizontalAlignment.Right
NotificationLayout.SortOrder = Enum.SortOrder.LayoutOrder

local function Notify(title, message, duration, notificationType)
    if HubClosed or not HubConfig.Notifications then
        return
    end

    local color = Theme.Silver

    if notificationType == "success" then
        color = Theme.Green
    elseif notificationType == "error" then
        color = Theme.Red
    end

    local toast = Instance.new("Frame")
    toast.Parent = NotificationHolder
    toast.Size = UDim2.new(1, 0, 0, 65)
    toast.BackgroundColor3 = Theme.Panel
    toast.BackgroundTransparency = 0.05
    toast.BorderSizePixel = 0
    toast.ZIndex = 501

    Corner(toast, 10)
    Stroke(toast, color, 1, 0.2)

    local titleLabel = Label(
        toast,
        title or HUB_NAME,
        11,
        color,
        Enum.Font.GothamBold
    )

    titleLabel.Position = UDim2.fromOffset(12, 8)
    titleLabel.Size = UDim2.new(1, -22, 0, 18)
    titleLabel.ZIndex = 502

    local messageLabel = Label(
        toast,
        message or "",
        9,
        Theme.SilverLight
    )

    messageLabel.Position = UDim2.fromOffset(12, 30)
    messageLabel.Size = UDim2.new(1, -22, 0, 22)
    messageLabel.TextWrapped = true
    messageLabel.ZIndex = 502

    toast.Position = UDim2.new(1, 30, 0, 0)
    toast.BackgroundTransparency = 1

    Tween(toast, {
        Position = UDim2.new(0, 0, 0, 0),
        BackgroundTransparency = 0.05
    }, 0.25)

    task.delay(duration or 3, function()
        if toast and toast.Parent then
            local out = Tween(toast, {
                Position = UDim2.new(1, 30, 0, 0),
                BackgroundTransparency = 1
            }, 0.2)

            out.Completed:Wait()

            if toast and toast.Parent then
                toast:Destroy()
            end
        end
    end)
end

--==============================================================
-- MAIN WINDOW
--==============================================================

local Main = Instance.new("Frame")
Main.Name = "Main"
Main.Parent = ScreenGui
Main.AnchorPoint = Vector2.new(0.5, 0.5)
Main.Position = UDim2.fromScale(0.5, 0.5)
Main.Size = UDim2.fromOffset(650, 430)
Main.BackgroundColor3 = Theme.Background
Main.BorderSizePixel = 0
Main.ClipsDescendants = true
Main.ZIndex = 2

Corner(Main, 14)
Stroke(Main, Theme.Chrome, 1.2, 0.35)

Gradient(
    Main,
    Theme.Background,
    Theme.Panel,
    35
)

-- Responsive scaling for mobile screens.
local MainScale = Instance.new("UIScale")
MainScale.Parent = Main

local function UpdateMainScale()
    local camera = workspace.CurrentCamera

    if not camera then
        return
    end

    local viewport = camera.ViewportSize

    local scaleX = (viewport.X - 24) / 650
    local scaleY = (viewport.Y - 70) / 430

    MainScale.Scale = math.clamp(
        math.min(scaleX, scaleY, 1),
        0.48,
        1
    )
end

UpdateMainScale()

if workspace.CurrentCamera then
    TrackConnection(
        workspace.CurrentCamera:GetPropertyChangedSignal(
            "ViewportSize"
        ):Connect(UpdateMainScale)
    )
end

local CurrentMainSize = UDim2.fromOffset(650, 430)

--==============================================================
-- HEADER
--==============================================================

local Header = Instance.new("Frame")
Header.Name = "Header"
Header.Parent = Main
Header.Size = UDim2.new(1, 0, 0, 65)
Header.BackgroundColor3 = Theme.Panel
Header.BorderSizePixel = 0
Header.ZIndex = 3

Gradient(
    Header,
    Color3.fromRGB(19, 19, 24),
    Theme.Panel,
    0
)

local HeaderLine = Instance.new("Frame")
HeaderLine.Parent = Header
HeaderLine.Position = UDim2.new(0, 0, 1, -1)
HeaderLine.Size = UDim2.new(1, 0, 0, 1)
HeaderLine.BackgroundColor3 = Theme.Chrome
HeaderLine.BackgroundTransparency = 0.65
HeaderLine.BorderSizePixel = 0

local HeaderLogo = Instance.new("ImageLabel")
HeaderLogo.Parent = Header
HeaderLogo.Position = UDim2.fromOffset(15, 10)
HeaderLogo.Size = UDim2.fromOffset(44, 44)
HeaderLogo.BackgroundTransparency = 1
HeaderLogo.Image = LOGO_ID
HeaderLogo.ScaleType = Enum.ScaleType.Fit
HeaderLogo.ZIndex = 4

local HeaderTitle = Label(
    Header,
    HUB_NAME,
    15,
    Theme.SilverLight,
    Enum.Font.GothamBlack
)

HeaderTitle.Position = UDim2.fromOffset(68, 11)
HeaderTitle.Size = UDim2.fromOffset(230, 23)
HeaderTitle.ZIndex = 4

local HeaderSubtitle = Label(
    Header,
    "BLACK CHROME  •  " .. HUB_VERSION,
    8,
    Theme.Muted,
    Enum.Font.GothamMedium
)

HeaderSubtitle.Position = UDim2.fromOffset(69, 34)
HeaderSubtitle.Size = UDim2.fromOffset(230, 16)
HeaderSubtitle.ZIndex = 4

--==============================================================
-- WINDOW CONTROLS
--==============================================================

local MinimizeButton = MakeButton(Header, "—", 30)
MinimizeButton.Name = "MinimizeButton"
MinimizeButton.Position = UDim2.new(1, -76, 0, 17)
MinimizeButton.Size = UDim2.fromOffset(28, 30)
MinimizeButton.ZIndex = 5

local CloseButton = MakeButton(Header, "×", 30)
CloseButton.Name = "CloseButton"
CloseButton.Position = UDim2.new(1, -40, 0, 17)
CloseButton.Size = UDim2.fromOffset(28, 30)
CloseButton.TextColor3 = Theme.Red
CloseButton.ZIndex = 5

--==============================================================
-- SIDEBAR / CONTENT
--==============================================================

local Sidebar = Instance.new("Frame")
Sidebar.Name = "Sidebar"
Sidebar.Parent = Main
Sidebar.Position = UDim2.fromOffset(0, 65)
Sidebar.Size = UDim2.new(0, 145, 1, -65)
Sidebar.BackgroundColor3 = Theme.Panel
Sidebar.BorderSizePixel = 0
Sidebar.ZIndex = 3

local SidebarLine = Instance.new("Frame")
SidebarLine.Parent = Sidebar
SidebarLine.AnchorPoint = Vector2.new(1, 0)
SidebarLine.Position = UDim2.new(1, 0, 0, 0)
SidebarLine.Size = UDim2.new(0, 1, 1, 0)
SidebarLine.BackgroundColor3 = Theme.Border
SidebarLine.BorderSizePixel = 0

local Content = Instance.new("Frame")
Content.Name = "Content"
Content.Parent = Main
Content.Position = UDim2.fromOffset(145, 65)
Content.Size = UDim2.new(1, -145, 1, -65)
Content.BackgroundTransparency = 1
Content.BorderSizePixel = 0
Content.ClipsDescendants = true
Content.ZIndex = 3

--==============================================================
-- END OF PART 1/5
-- NEXT: PART 2/5 - NAVIGATION / HOME / PLAYER
--==============================================================
--==============================================================
-- HOLLOW HUB v1.0 | PART 2/5
-- NAVIGATION / HOME / PLAYER
--==============================================================

local Pages = {}
local NavButtons = {}
local CurrentPage = nil

local pageNames = {
    "Home",
    "Player",
    "Auto Farm",
    "Teleport",
    "Settings"
}

--==============================================================
-- PAGE CREATION
--==============================================================

for _, name in ipairs(pageNames) do
    local page = Instance.new("ScrollingFrame")
    page.Name = name:gsub("%s+", "") .. "Page"
    page.Parent = Content
    page.Size = UDim2.fromScale(1, 1)
    page.BackgroundTransparency = 1
    page.BorderSizePixel = 0
    page.ScrollBarThickness = 3
    page.ScrollBarImageColor3 = Theme.Silver
    page.CanvasSize = UDim2.new(0, 0, 0, 0)
    page.AutomaticCanvasSize = Enum.AutomaticSize.Y
    page.ScrollingDirection = Enum.ScrollingDirection.Y
    page.Visible = false
    page.ZIndex = 4

    local padding = Instance.new("UIPadding")
    padding.Parent = page
    padding.PaddingTop = UDim.new(0, 14)
    padding.PaddingBottom = UDim.new(0, 14)
    padding.PaddingLeft = UDim.new(0, 14)
    padding.PaddingRight = UDim.new(0, 14)

    local layout = Instance.new("UIListLayout")
    layout.Parent = page
    layout.Padding = UDim.new(0, 9)
    layout.SortOrder = Enum.SortOrder.LayoutOrder
    layout.HorizontalAlignment = Enum.HorizontalAlignment.Center

    Pages[name] = page
end

--==============================================================
-- PAGE HELPERS
--==============================================================

local function PageTitle(parent, title, subtitle)
    local holder = Instance.new("Frame")
    holder.Name = "PageHeader"
    holder.Parent = parent
    holder.Size = UDim2.new(1, -4, 0, 48)
    holder.BackgroundTransparency = 1
    holder.LayoutOrder = 1

    local titleLabel = Label(
        holder,
        string.upper(title),
        17,
        Theme.SilverLight,
        Enum.Font.GothamBlack
    )

    titleLabel.Position = UDim2.fromOffset(2, 0)
    titleLabel.Size = UDim2.new(1, -4, 0, 25)

    local subtitleLabel = Label(
        holder,
        subtitle or "",
        8,
        Theme.Muted,
        Enum.Font.GothamMedium
    )

    subtitleLabel.Position = UDim2.fromOffset(3, 27)
    subtitleLabel.Size = UDim2.new(1, -4, 0, 15)

    return holder
end

local function Section(parent, text)
    local holder = Instance.new("Frame")
    holder.Name = "Section"
    holder.Parent = parent
    holder.Size = UDim2.new(1, -4, 0, 23)
    holder.BackgroundTransparency = 1

    local label = Label(
        holder,
        string.upper(text),
        9,
        Theme.Chrome,
        Enum.Font.GothamBold
    )

    label.Position = UDim2.fromOffset(3, 0)
    label.Size = UDim2.new(1, -6, 1, 0)

    local line = Instance.new("Frame")
    line.Parent = holder
    line.AnchorPoint = Vector2.new(0, 0.5)
    line.Position = UDim2.new(0, 3, 1, 1)
    line.Size = UDim2.new(1, -6, 0, 1)
    line.BackgroundColor3 = Theme.Border
    line.BorderSizePixel = 0

    return holder
end

local function MakeCard(parent, height)
    local card = Instance.new("Frame")
    card.Name = "GlassCard"
    card.Parent = parent
    card.Size = UDim2.new(1, -4, 0, height or 70)
    card.BackgroundColor3 = Theme.PanelLight
    card.BackgroundTransparency = 0.04
    card.BorderSizePixel = 0
    card.ClipsDescendants = true

    Corner(card, 10)
    Stroke(card, Theme.Border, 1, 0.18)

    local accent = Instance.new("Frame")
    accent.Parent = card
    accent.Position = UDim2.fromOffset(0, 9)
    accent.Size = UDim2.new(0, 2, 1, -18)
    accent.BackgroundColor3 = Theme.Chrome
    accent.BackgroundTransparency = 0.25
    accent.BorderSizePixel = 0

    return card
end

--==============================================================
-- NAVIGATION
--==============================================================

local navHeader = Label(
    Sidebar,
    "MENU",
    9,
    Theme.Muted,
    Enum.Font.GothamBold
)

navHeader.Position = UDim2.fromOffset(16, 16)
navHeader.Size = UDim2.new(1, -25, 0, 18)

local function SetPage(name)
    if not Pages[name] then
        return
    end

    CurrentPage = name

    for pageName, page in pairs(Pages) do
        page.Visible = pageName == name
    end

    for buttonName, button in pairs(NavButtons) do
        local selected = buttonName == name

        button.BackgroundColor3 = selected
            and Color3.fromRGB(35, 35, 43)
            or Theme.Panel

        button.TextColor3 = selected
            and Theme.SilverLight
            or Theme.Muted

        local outline = button:FindFirstChild("ActiveStroke")

        if outline then
            outline.Transparency = selected and 0.15 or 1
        end
    end
end

for index, name in ipairs(pageNames) do
    local button = Instance.new("TextButton")
    button.Name = name:gsub("%s+", "") .. "Nav"
    button.Parent = Sidebar
    button.Position = UDim2.fromOffset(9, 43 + ((index - 1) * 43))
    button.Size = UDim2.new(1, -18, 0, 36)
    button.BackgroundColor3 = Theme.Panel
    button.BorderSizePixel = 0
    button.Text = "   " .. string.upper(name)
    button.TextColor3 = Theme.Muted
    button.TextSize = 9
    button.Font = Enum.Font.GothamBold
    button.TextXAlignment = Enum.TextXAlignment.Left
    button.AutoButtonColor = false

    Corner(button, 7)

    local outline = Stroke(button, Theme.Chrome, 1, 1)
    outline.Name = "ActiveStroke"

    NavButtons[name] = button

    TrackConnection(button.Activated:Connect(function()
        SetPage(name)
    end))
end

local sidebarFooter = Label(
    Sidebar,
    "HOLLOW • PREMIUM",
    8,
    Theme.Muted,
    Enum.Font.GothamMedium
)

sidebarFooter.AnchorPoint = Vector2.new(0, 1)
sidebarFooter.Position = UDim2.new(0, 13, 1, -13)
sidebarFooter.Size = UDim2.new(1, -20, 0, 16)

--==============================================================
-- HOME PAGE
-- LINKS WILL BE CONFIGURED LATER
--==============================================================

local HomePage = Pages.Home

PageTitle(
    HomePage,
    "Welcome",
    "HOLLOW HUB • BLACK CHROME EXPERIENCE"
)

local HomeCard = MakeCard(HomePage, 125)

local HomeLogo = Instance.new("ImageLabel")
HomeLogo.Parent = HomeCard
HomeLogo.BackgroundTransparency = 1
HomeLogo.Image = LOGO_ID
HomeLogo.ScaleType = Enum.ScaleType.Fit
HomeLogo.Position = UDim2.fromOffset(12, 17)
HomeLogo.Size = UDim2.fromOffset(75, 75)

local HomeTitle = Label(
    HomeCard,
    "HOLLOW HUB",
    15,
    Theme.SilverLight,
    Enum.Font.GothamBlack
)

HomeTitle.Position = UDim2.fromOffset(100, 29)
HomeTitle.Size = UDim2.new(1, -110, 0, 24)

local HomeSubtitle = Label(
    HomeCard,
    "YOUR DARK PREMIUM EXPERIENCE",
    8,
    Theme.Muted,
    Enum.Font.GothamMedium
)

HomeSubtitle.Position = UDim2.fromOffset(101, 56)
HomeSubtitle.Size = UDim2.new(1, -110, 0, 18)

local HomeInfo = MakeCard(HomePage, 58)

local HomeInfoText = Label(
    HomeInfo,
    "LINKS AND COMMUNITY INFORMATION WILL BE ADDED HERE.",
    9,
    Theme.Muted,
    Enum.Font.GothamMedium
)

HomeInfoText.Position = UDim2.fromOffset(13, 10)
HomeInfoText.Size = UDim2.new(1, -26, 0, 38)
HomeInfoText.TextWrapped = true

--==============================================================
-- PLAYER PAGE
--==============================================================

local PlayerPage = Pages.Player

PageTitle(
    PlayerPage,
    "Player",
    "LIVE PLAYER INFORMATION"
)

local function FormatNumber(value)
    local number = tonumber(value)

    if not number then
        return tostring(value or "N/A")
    end

    local formatted = tostring(math.floor(number))
    local result = formatted

    while true do
        local replaced, count = result:gsub(
            "^(-?%d+)(%d%d%d)",
            "%1,%2"
        )

        result = replaced

        if count == 0 then
            break
        end
    end

    return result
end

local function NormalizeName(name)
    return string.lower(
        tostring(name):gsub("[%s_%-]", "")
    )
end

local function FindPlayerStat(aliases)
    local leaderstats = Player:FindFirstChild("leaderstats")

    if leaderstats then
        for _, alias in ipairs(aliases) do
            local wanted = NormalizeName(alias)

            for _, object in ipairs(leaderstats:GetChildren()) do
                if NormalizeName(object.Name) == wanted then
                    if object:IsA("ValueBase") then
                        return object.Value, object
                    end
                end
            end
        end
    end

    for _, alias in ipairs(aliases) do
        local attribute = Player:GetAttribute(alias)

        if attribute ~= nil then
            return attribute, nil
        end
    end

    return nil, nil
end

local function CreatePlayerInfoCard(title, initialValue)
    local card = MakeCard(PlayerPage, 67)

    local titleLabel = Label(
        card,
        string.upper(title),
        9,
        Theme.Muted,
        Enum.Font.GothamBold
    )

    titleLabel.Position = UDim2.fromOffset(13, 9)
    titleLabel.Size = UDim2.new(1, -26, 0, 16)

    local valueLabel = Label(
        card,
        initialValue or "LOADING...",
        17,
        Theme.SilverLight,
        Enum.Font.GothamBlack
    )

    valueLabel.Position = UDim2.fromOffset(13, 29)
    valueLabel.Size = UDim2.new(1, -26, 0, 27)

    return card, valueLabel
end

local _, MoneyValue = CreatePlayerInfoCard(
    "Money",
    "LOADING..."
)

local _, GemsValue = CreatePlayerInfoCard(
    "Gems",
    "LOADING..."
)

local _, RebirthValue = CreatePlayerInfoCard(
    "Rebirths",
    "LOADING..."
)

local _, RuntimeValue = CreatePlayerInfoCard(
    "Script Runtime",
    "00:00:00"
)

local function FormatRuntime(seconds)
    seconds = math.max(0, math.floor(seconds))

    local hours = math.floor(seconds / 3600)
    local minutes = math.floor((seconds % 3600) / 60)
    local remaining = seconds % 60

    return string.format(
        "%02d:%02d:%02d",
        hours,
        minutes,
        remaining
    )
end

local function UpdatePlayerInformation()
    -- Money aliases include Steps as a fallback for games
    -- where the primary currency is represented by Steps.
    local money = FindPlayerStat({
        "Money",
        "Cash",
        "Coins",
        "Currency",
        "Steps"
    })

    local gems = FindPlayerStat({
        "Gems",
        "Gem"
    })

    local rebirths = FindPlayerStat({
        "Rebirths",
        "Rebirth",
        "RebirthCount"
    })

    MoneyValue.Text = money ~= nil
        and FormatNumber(money)
        or "NOT FOUND"

    GemsValue.Text = gems ~= nil
        and FormatNumber(gems)
        or "NOT FOUND"

    RebirthValue.Text = rebirths ~= nil
        and FormatNumber(rebirths)
        or "NOT FOUND"

    RuntimeValue.Text = FormatRuntime(
        os.clock() - SCRIPT_START_TIME
    )
end

-- Update values periodically without using Heartbeat.
task.spawn(function()
    while not HubClosed do
        UpdatePlayerInformation()
        task.wait(1)
    end
end)

UpdatePlayerInformation()

--==============================================================
-- INITIAL PAGE
--==============================================================

SetPage("Home")

--==============================================================
-- END OF PART 2/5
-- NEXT: PART 3/5 - AUTO FARM
--==============================================================
--==============================================================
-- HOLLOW HUB v1.2 | PART 3/5
-- AUTO FARM - ANTI FREEZE
-- ORBS / GEMS / HOOPS / REBIRTH
--==============================================================

local AutoFarmPage = Pages["Auto Farm"]

PageTitle(
    AutoFarmPage,
    "Auto Farm",
    "AUTOMATIC FARM CONTROL"
)

Section(AutoFarmPage, "FARM SYSTEMS")

--==============================================================
-- FARM STATES
--==============================================================

local farmState = {
    Orbs = false,
    Hoops = false,
    Gems = false,
    Rebirth = false
}

local farmButtons = {}
local runningLoops = {}
local loopGeneration = {}

local farmIntervals = {
    Orbs = 0.5,
    Hoops = 1,
    Gems = 0.75,
    Rebirth = 2
}

--==============================================================
-- REMOTES
--==============================================================

local function GetOrbEvent()
    local events = RS:FindFirstChild("rEvents")
    return events and events:FindFirstChild("orbEvent")
end

local function GetRebirthEvent()
    return RS:FindFirstChild("rebirthRequest")
end

--==============================================================
-- CURRENT MAP
--==============================================================

local function GetCurrentMap()
    local currentMap = Player:FindFirstChild("currentMap")

    if currentMap and currentMap:IsA("StringValue") then
        return currentMap.Value
    end

    return "City"
end

--==============================================================
-- ORB DATABASE
--==============================================================

local function GetOrbNames()
    local folder = RS:FindFirstChild("Orbs")
    local names = {}

    if not folder then
        return names
    end

    for _, orb in ipairs(folder:GetChildren()) do
        if orb.Name ~= "Gem" then
            table.insert(names, orb.Name)
        end
    end

    table.sort(names)

    return names
end

--==============================================================
-- AUTO ORBS
--==============================================================

local function CollectOrbs()
    local event = GetOrbEvent()

    if not event then
        warn("[HOLLOW HUB] orbEvent não encontrado")
        return
    end

    local names = GetOrbNames()

    if #names == 0 then
        warn("[HOLLOW HUB] Nenhum Orb encontrado")
        return
    end

    local index = 1
    local map = GetCurrentMap()

    while farmState.Orbs and not HubClosed do
        local orbName = names[index]

        if orbName then
            local success, err = pcall(function()
                event:FireServer(
                    "collectOrb",
                    orbName,
                    map
                )
            end)

            if not success then
                warn("[HOLLOW HUB] Orb:", err)
            end
        end

        index += 1

        if index > #names then
            index = 1
            map = GetCurrentMap()
        end

        task.wait(farmIntervals.Orbs)
    end
end

--==============================================================
-- AUTO GEMS
--==============================================================

local function CollectGems()
    local event = GetOrbEvent()

    if not event then
        warn("[HOLLOW HUB] orbEvent não encontrado")
        return
    end

    local folder = RS:FindFirstChild("Orbs")

    if not folder or not folder:FindFirstChild("Gem") then
        warn("[HOLLOW HUB] Orb Gem não encontrado")
        return
    end

    while farmState.Gems and not HubClosed do
        local map = GetCurrentMap()

        local success, err = pcall(function()
            event:FireServer(
                "collectOrb",
                "Gem",
                map
            )
        end)

        if not success then
            warn("[HOLLOW HUB] Gem:", err)
        end

        task.wait(farmIntervals.Gems)
    end
end

--==============================================================
-- AUTO HOOPS
--==============================================================

local function CollectHoops()
    local originalPositions = {}

    while farmState.Hoops and not HubClosed do
        local character = Player.Character
        local root = character
            and character:FindFirstChild("HumanoidRootPart")

        local folder = workspace:FindFirstChild("Hoops")

        if not root or not folder then
            task.wait(1)
            continue
        end

        local hoops = {}

        for _, hoop in ipairs(folder:GetChildren()) do
            if hoop:IsA("BasePart") then
                if not originalPositions[hoop] then
                    originalPositions[hoop] = hoop.CFrame
                end

                table.insert(hoops, hoop)
            end
        end

        if #hoops == 0 then
            task.wait(1)
            continue
        end

        local target = root.CFrame * CFrame.new(0, 2, 0)

        for _, hoop in ipairs(hoops) do
            if not farmState.Hoops or HubClosed then
                break
            end

            if hoop.Parent then
                pcall(function()
                    hoop.CFrame = target
                end)
            end

            task.wait(0.03)
        end

        task.wait(1)

        for _, hoop in ipairs(hoops) do
            local original = originalPositions[hoop]

            if original and hoop.Parent then
                pcall(function()
                    hoop.CFrame = original
                end)
            end
        end

        task.wait(7.6)
    end

    -- Restore original positions.
    for hoop, original in pairs(originalPositions) do
        if hoop and hoop.Parent then
            pcall(function()
                hoop.CFrame = original
            end)
        end
    end
end

--==============================================================
-- AUTO REBIRTH
--==============================================================

local function DoRebirth()
    local event = GetRebirthEvent()

    if not event then
        warn("[HOLLOW HUB] rebirthRequest não encontrado")
        return
    end

    pcall(function()
        event:FireServer()
    end)
end

--==============================================================
-- CALLBACKS
--==============================================================

local farmCallbacks = {
    Orbs = CollectOrbs,
    Hoops = CollectHoops,
    Gems = CollectGems,
    Rebirth = DoRebirth
}

--==============================================================
-- FARM CARDS
--==============================================================

local function CreateFarmCard(name, description)
    local card = MakeCard(AutoFarmPage, 72)

    local title = Label(
        card,
        string.upper(name),
        12,
        Theme.SilverLight,
        Enum.Font.GothamBold
    )

    title.Position = UDim2.fromOffset(12, 9)
    title.Size = UDim2.new(0.55, 0, 0, 20)

    local subtitle = Label(
        card,
        description,
        9,
        Theme.Muted
    )

    subtitle.Position = UDim2.fromOffset(12, 36)
    subtitle.Size = UDim2.new(0.58, 0, 0, 17)

    local button = MakeButton(card, "OFF", 34)

    button.Position = UDim2.new(1, -85, 0.5, -17)
    button.Size = UDim2.fromOffset(73, 34)

    farmButtons[name] = button

    return button
end

local OrbButton = CreateFarmCard(
    "Orbs",
    "Collect normal orbs"
)

local HoopButton = CreateFarmCard(
    "Hoops",
    "Automatic hoop collection"
)

local GemButton = CreateFarmCard(
    "Gems",
    "Collect gem orbs"
)

local RebirthButton = CreateFarmCard(
    "Rebirth",
    "Automatic rebirth"
)

--==============================================================
-- BUTTON APPEARANCE
--==============================================================

local function UpdateFarmButton(name)
    local button = farmButtons[name]

    if not button then
        return
    end

    if farmState[name] then
        button.Text = "ON"
        button.BackgroundColor3 =
            Color3.fromRGB(27, 43, 35)
        button.TextColor3 = Theme.Green
    else
        button.Text = "OFF"
        button.BackgroundColor3 = Theme.PanelLight
        button.TextColor3 = Theme.SilverLight
    end
end

--==============================================================
-- START FARM - ANTI FREEZE
--==============================================================

local function StartFarm(name)
    if HubClosed or farmState[name] then
        return
    end

    local callback = farmCallbacks[name]

    if not callback then
        warn("[HOLLOW HUB] Farm inválido:", name)
        return
    end

    farmState[name] = true

    loopGeneration[name] =
        (loopGeneration[name] or 0) + 1

    local generation = loopGeneration[name]

    HubConfig.Farms[name] = true

    UpdateFarmButton(name)
    SaveConfig()

    runningLoops[name] = task.spawn(function()
        while farmState[name]
        and not HubClosed
        and loopGeneration[name] == generation do

            local success, err = pcall(callback)

            if not success then
                warn(
                    "[HOLLOW HUB] "
                    .. name
                    .. " ERROR: "
                    .. tostring(err)
                )
            end

            if farmState[name]
            and not HubClosed
            and loopGeneration[name] == generation then
                task.wait(farmIntervals[name] or 0.5)
            end
        end

        if loopGeneration[name] == generation then
            runningLoops[name] = nil
        end
    end)

    Notify(
        "AUTO FARM",
        name .. " enabled",
        2,
        "success"
    )
end

--==============================================================
-- STOP FARM
--==============================================================

local function StopFarm(name)
    if not farmState[name] then
        return
    end

    farmState[name] = false

    loopGeneration[name] =
        (loopGeneration[name] or 0) + 1

    runningLoops[name] = nil

    HubConfig.Farms[name] = false

    UpdateFarmButton(name)
    SaveConfig()
end

--==============================================================
-- TOGGLE FARM
--==============================================================

local function ToggleFarm(name)
    if farmState[name] then
        StopFarm(name)

        Notify(
            "AUTO FARM",
            name .. " disabled",
            2,
            "info"
        )
    else
        StartFarm(name)
    end
end

--==============================================================
-- BUTTON CONNECTIONS
--==============================================================

TrackConnection(OrbButton.Activated:Connect(function()
    ToggleFarm("Orbs")
end))

TrackConnection(HoopButton.Activated:Connect(function()
    ToggleFarm("Hoops")
end))

TrackConnection(GemButton.Activated:Connect(function()
    ToggleFarm("Gems")
end))

TrackConnection(RebirthButton.Activated:Connect(function()
    ToggleFarm("Rebirth")
end))

--==============================================================
-- STOP ALL FARMS
--==============================================================

local function StopAllFarms()
    for name in pairs(farmState) do
        farmState[name] = false

        loopGeneration[name] =
            (loopGeneration[name] or 0) + 1

        runningLoops[name] = nil
        HubConfig.Farms[name] = false

        UpdateFarmButton(name)
    end

    SaveConfig()
end

--==============================================================
-- FARM STATUS
--==============================================================

local FarmStatusCard = MakeCard(AutoFarmPage, 65)

local FarmStatusLabel = Label(
    FarmStatusCard,
    "ACTIVE FARMS: 0",
    11,
    Theme.SilverLight,
    Enum.Font.GothamBold
)

FarmStatusLabel.Position = UDim2.fromOffset(12, 10)
FarmStatusLabel.Size = UDim2.new(1, -24, 0, 20)

local FarmStatusDescription = Label(
    FarmStatusCard,
    "All farm systems stopped",
    9,
    Theme.Muted
)

FarmStatusDescription.Position = UDim2.fromOffset(12, 34)
FarmStatusDescription.Size = UDim2.new(1, -24, 0, 16)

local function RefreshFarmStatus()
    local count = 0

    for _, enabled in pairs(farmState) do
        if enabled then
            count += 1
        end
    end

    FarmStatusLabel.Text = "ACTIVE FARMS: " .. count

    if count > 0 then
        FarmStatusDescription.Text =
            "Automatic systems running"

        FarmStatusLabel.TextColor3 = Theme.Green
    else
        FarmStatusDescription.Text =
            "All farm systems stopped"

        FarmStatusLabel.TextColor3 = Theme.SilverLight
    end
end

TrackConnection(RunService.Heartbeat:Connect(function()
    if not HubClosed then
        RefreshFarmStatus()
    end
end))

--==============================================================
-- RESTORE SAVED CONFIGURATION
-- Farms start OFF for safer initialization.
--==============================================================

for name in pairs(farmState) do
    farmState[name] = false
    HubConfig.Farms[name] = false
    UpdateFarmButton(name)
end

SaveConfig()

--==============================================================
-- END OF PART 3/5
--==============================================================
--==============================================================
-- HOLLOW HUB v1.0 | PART 4/5
-- TELEPORT / SERVER HOP / SETTINGS
--==============================================================

--==============================================================
-- TELEPORT PAGE
--==============================================================

local TeleportPage = Pages.Teleport

PageTitle(
    TeleportPage,
    "Teleport",
    "WORLD DESTINATION CONTROL"
)

local TeleportStatus = MakeCard(TeleportPage, 55)

local TeleportStatusText = Label(
    TeleportStatus,
    "●  SELECT A DESTINATION",
    10,
    Theme.Muted,
    Enum.Font.GothamBold
)

TeleportStatusText.Position = UDim2.fromOffset(12, 16)
TeleportStatusText.Size = UDim2.new(1, -24, 0, 22)

Section(TeleportPage, "CITY DESTINATIONS")

--==============================================================
-- TELEPORT TARGETS
--==============================================================

local function GetTeleportTarget(name)
    local areaParts = workspace:FindFirstChild("areaTeleportParts")

    if name == "City" then
        return workspace:FindFirstChild("SpawnLocation")
    end

    if not areaParts then
        return nil
    end

    local targets = {
        ["Magma City"] = "infernoCaveToMagmaCity",
        ["Speed Jungle"] = "jungleCaveToSpeedJungle",
        ["Snow City"] = "mysteriousCaveToSnowCity",
        ["Legends Highway"] = "electroCaveToLegendsHighway"
    }

    local objectName = targets[name]

    if not objectName then
        return nil
    end

    return areaParts:FindFirstChild(objectName)
end

local function GetTargetCFrame(target)
    if not target then
        return nil
    end

    if target:IsA("BasePart") then
        return target.CFrame
    end

    if target:IsA("Attachment") then
        return target.WorldCFrame
    end

    return nil
end

local function TeleportTo(destination)
    local target = GetTeleportTarget(destination)
    local targetCFrame = GetTargetCFrame(target)

    if not targetCFrame then
        TeleportStatusText.Text =
            "●  DESTINATION NOT FOUND: " .. destination

        TeleportStatusText.TextColor3 = Theme.Red

        Notify(
            "TELEPORT",
            "Destination not found: " .. destination,
            3,
            "error"
        )

        return
    end

    local character = Player.Character
    local root = character
        and character:FindFirstChild("HumanoidRootPart")

    if not root then
        TeleportStatusText.Text = "●  CHARACTER NOT FOUND"
        TeleportStatusText.TextColor3 = Theme.Red

        Notify(
            "TELEPORT",
            "Character not found",
            3,
            "error"
        )

        return
    end

    local success, errorMessage = pcall(function()
        root.CFrame = targetCFrame + Vector3.new(0, 4, 0)
    end)

    if success then
        TeleportStatusText.Text =
            "●  TELEPORTED TO " .. string.upper(destination)

        TeleportStatusText.TextColor3 = Theme.Green

        Notify(
            "TELEPORT SUCCESS",
            "You arrived at " .. destination,
            2.5,
            "success"
        )
    else
        TeleportStatusText.Text = "●  TELEPORT FAILED"
        TeleportStatusText.TextColor3 = Theme.Red

        warn("HOLLOW HUB Teleport:", errorMessage)

        Notify(
            "TELEPORT ERROR",
            "Unable to teleport",
            3,
            "error"
        )
    end
end

--==============================================================
-- TELEPORT BUTTONS
--==============================================================

local destinations = {
    {
        Name = "City",
        Description = "Main city spawn"
    },
    {
        Name = "Magma City",
        Description = "Magma world"
    },
    {
        Name = "Speed Jungle",
        Description = "Jungle world"
    },
    {
        Name = "Snow City",
        Description = "Snow world"
    },
    {
        Name = "Legends Highway",
        Description = "Legends world"
    }
}

for _, destination in ipairs(destinations) do
    local card = MakeCard(TeleportPage, 66)

    local title = Label(
        card,
        destination.Name,
        12,
        Theme.SilverLight,
        Enum.Font.GothamBold
    )

    title.Position = UDim2.fromOffset(12, 8)
    title.Size = UDim2.new(0.55, 0, 0, 20)

    local subtitle = Label(
        card,
        destination.Description,
        9,
        Theme.Muted
    )

    subtitle.Position = UDim2.fromOffset(12, 33)
    subtitle.Size = UDim2.new(0.55, 0, 0, 17)

    local button = MakeButton(card, "GO  →", 34)

    button.Position = UDim2.new(1, -85, 0.5, -17)
    button.Size = UDim2.fromOffset(73, 34)

    TrackConnection(button.Activated:Connect(function()
        TeleportTo(destination.Name)
    end))
end

--==============================================================
-- SERVER HOP
--==============================================================

Section(TeleportPage, "SERVER CONTROL")

local ServerCard = MakeCard(TeleportPage, 90)

local ServerTitle = Label(
    ServerCard,
    "SERVER HOP",
    12,
    Theme.SilverLight,
    Enum.Font.GothamBold
)

ServerTitle.Position = UDim2.fromOffset(12, 8)

local ServerDescription = Label(
    ServerCard,
    "Find another available public server",
    9,
    Theme.Muted
)

ServerDescription.Position = UDim2.fromOffset(12, 31)

local ServerHopButton = MakeButton(
    ServerCard,
    "HOP",
    34
)

ServerHopButton.Position = UDim2.new(1, -85, 0.5, -17)
ServerHopButton.Size = UDim2.fromOffset(73, 34)

local hopping = false

TrackConnection(ServerHopButton.Activated:Connect(function()
    if hopping or HubClosed then
        return
    end

    hopping = true
    ServerHopButton.Text = "SEARCHING..."

    Notify(
        "SERVER HOP",
        "Searching for another server...",
        2,
        "info"
    )

    local success, result = pcall(function()
        local url =
            "https://games.roblox.com/v1/games/"
            .. tostring(game.PlaceId)
            .. "/servers/Public?sortOrder=Asc&limit=100"

        local response = game:HttpGet(url)
        local data = HttpService:JSONDecode(response)

        local candidates = {}

        for _, server in ipairs(data.data or {}) do
            if server.id ~= game.JobId
            and server.playing < server.maxPlayers then
                table.insert(candidates, server.id)
            end
        end

        if #candidates == 0 then
            error("No available servers found")
        end

        local serverId = candidates[
            math.random(1, #candidates)
        ]

        TeleportService:TeleportToPlaceInstance(
            game.PlaceId,
            serverId,
            Player
        )
    end)

    if not success then
        ServerHopButton.Text = "FAILED"

        warn("HOLLOW HUB Server Hop:", result)

        Notify(
            "SERVER HOP ERROR",
            tostring(result),
            3,
            "error"
        )
    else
        ServerHopButton.Text = "CONNECTING..."

        Notify(
            "SERVER HOP",
            "Connecting to another server...",
            3,
            "success"
        )
    end

    task.wait(2)

    hopping = false

    if ServerHopButton.Parent and not HubClosed then
        ServerHopButton.Text = "HOP"
    end
end))

--==============================================================
-- SETTINGS PAGE
--==============================================================

local SettingsPage = Pages.Settings

PageTitle(
    SettingsPage,
    "Settings",
    "PERFORMANCE AND VISUAL CONTROL"
)

Section(SettingsPage, "PERFORMANCE")

--==============================================================
-- FPS BOOST CARD
--==============================================================

local FPSCard = MakeCard(SettingsPage, 85)

local FPSTitle = Label(
    FPSCard,
    "FPS BOOST",
    13,
    Theme.SilverLight,
    Enum.Font.GothamBold
)

FPSTitle.Position = UDim2.fromOffset(12, 9)

local FPSDescription = Label(
    FPSCard,
    "Reduce visual effects and improve performance",
    9,
    Theme.Muted
)

FPSDescription.Position = UDim2.fromOffset(12, 34)

local FPSButton = MakeButton(
    FPSCard,
    "ENABLE",
    34
)

FPSButton.Position = UDim2.new(1, -105, 0.5, -17)
FPSButton.Size = UDim2.fromOffset(93, 34)

--==============================================================
-- FPS BOOST SYSTEM
--==============================================================

local fpsEnabled = false

local savedLighting = {}
local savedEffects = {}
local savedParts = {}

local function SaveLighting()
    savedLighting = {
        GlobalShadows = Lighting.GlobalShadows,
        FogEnd = Lighting.FogEnd,
        Brightness = Lighting.Brightness,
        EnvironmentDiffuseScale =
            Lighting.EnvironmentDiffuseScale,
        EnvironmentSpecularScale =
            Lighting.EnvironmentSpecularScale
    }

    savedEffects = {}
    savedParts = {}

    for _, object in ipairs(Lighting:GetChildren()) do
        if object:IsA("PostEffect") then
            savedEffects[object] = object.Enabled
        end
    end

    for _, object in ipairs(workspace:GetDescendants()) do
        if object:IsA("BasePart") then
            savedParts[object] = {
                Material = object.Material,
                Reflectance = object.Reflectance
            }
        end
    end
end

local function EnableFPSBoost(silent)
    if fpsEnabled then
        return
    end

    SaveLighting()

    Lighting.GlobalShadows = false
    Lighting.FogEnd = 100000
    Lighting.Brightness = 1
    Lighting.EnvironmentDiffuseScale = 0
    Lighting.EnvironmentSpecularScale = 0

    for effect in pairs(savedEffects) do
        if effect.Parent then
            effect.Enabled = false
        end
    end

    for part in pairs(savedParts) do
        if part.Parent then
            part.Material = Enum.Material.Plastic
            part.Reflectance = 0
        end
    end

    fpsEnabled = true
    HubConfig.FPSBoost = true

    SaveConfig()

    FPSButton.Text = "ENABLED"
    FPSButton.BackgroundColor3 = Color3.fromRGB(27, 43, 35)

    if not silent then
        Notify(
            "FPS BOOST",
            "Performance mode enabled",
            2.5,
            "success"
        )
    end
end

local function DisableFPSBoost(silent)
    if not fpsEnabled then
        return
    end

    if savedLighting.GlobalShadows ~= nil then
        Lighting.GlobalShadows = savedLighting.GlobalShadows
        Lighting.FogEnd = savedLighting.FogEnd
        Lighting.Brightness = savedLighting.Brightness

        Lighting.EnvironmentDiffuseScale =
            savedLighting.EnvironmentDiffuseScale

        Lighting.EnvironmentSpecularScale =
            savedLighting.EnvironmentSpecularScale
    end

    for effect, enabled in pairs(savedEffects) do
        if effect.Parent then
            effect.Enabled = enabled
        end
    end

    for part, properties in pairs(savedParts) do
        if part.Parent then
            part.Material = properties.Material
            part.Reflectance = properties.Reflectance
        end
    end

    savedLighting = {}
    savedEffects = {}
    savedParts = {}

    fpsEnabled = false
    HubConfig.FPSBoost = false

    SaveConfig()

    FPSButton.Text = "ENABLE"
    FPSButton.BackgroundColor3 = Theme.PanelLight

    if not silent then
        Notify(
            "FPS BOOST",
            "Original visual settings restored",
            2.5,
            "success"
        )
    end
end

local function RestoreFPSBoost()
    if fpsEnabled then
        DisableFPSBoost(true)
    end
end

TrackConnection(FPSButton.Activated:Connect(function()
    if fpsEnabled then
        DisableFPSBoost()
    else
        EnableFPSBoost()
    end
end))

--==============================================================
-- LOAD SAVED FPS SETTING
--==============================================================

if HubConfig.FPSBoost then
    task.defer(function()
        if not HubClosed and FPSButton.Parent then
            EnableFPSBoost(true)
        end
    end)
end

--==============================================================
-- NOTIFICATION SETTINGS
--==============================================================

Section(SettingsPage, "INTERFACE")

local NotificationCard = MakeCard(SettingsPage, 75)

local NotificationTitle = Label(
    NotificationCard,
    "NOTIFICATIONS",
    12,
    Theme.SilverLight,
    Enum.Font.GothamBold
)

NotificationTitle.Position = UDim2.fromOffset(12, 9)

local NotificationDescription = Label(
    NotificationCard,
    "Show system notifications",
    9,
    Theme.Muted
)

NotificationDescription.Position = UDim2.fromOffset(12, 34)

local NotificationButton = MakeButton(
    NotificationCard,
    HubConfig.Notifications and "ON" or "OFF",
    32
)

NotificationButton.Position = UDim2.new(1, -82, 0.5, -16)
NotificationButton.Size = UDim2.fromOffset(70, 32)

TrackConnection(NotificationButton.Activated:Connect(function()
    HubConfig.Notifications = not HubConfig.Notifications

    NotificationButton.Text = HubConfig.Notifications
        and "ON"
        or "OFF"

    SaveConfig()

    if HubConfig.Notifications then
        Notify(
            "NOTIFICATIONS",
            "Notifications enabled",
            2,
            "success"
        )
    end
end))

--==============================================================
-- CONFIGURATION STATUS
--==============================================================

Section(SettingsPage, "CONFIGURATION")

local ConfigCard = MakeCard(SettingsPage, 70)

local ConfigTitle = Label(
    ConfigCard,
    "CONFIGURATION",
    12,
    Theme.SilverLight,
    Enum.Font.GothamBold
)

ConfigTitle.Position = UDim2.fromOffset(12, 8)

local ConfigStatusText = Label(
    ConfigCard,
    ConfigAvailable
        and "File storage available"
        or "Executor file functions unavailable",
    9,
    Theme.Muted
)

ConfigStatusText.Position = UDim2.fromOffset(12, 33)

local SaveConfigButton = MakeButton(
    ConfigCard,
    "SAVE",
    32
)

SaveConfigButton.Position = UDim2.new(1, -82, 0.5, -16)
SaveConfigButton.Size = UDim2.fromOffset(70, 32)

TrackConnection(SaveConfigButton.Activated:Connect(function()
    local success = SaveConfig()

    if success then
        ConfigStatusText.Text = "Configuration saved successfully"

        Notify(
            "CONFIGURATION",
            "Settings saved",
            2.5,
            "success"
        )
    else
        ConfigStatusText.Text = "File storage unavailable"

        Notify(
            "CONFIGURATION",
            "Executor does not support file saving",
            3,
            "error"
        )
    end
end))

--==============================================================
-- END OF PART 4/5
-- NEXT: PART 5/5 - FLOATING / INTRO / CLOSE
--==============================================================
--==============================================================
-- HOLLOW HUB v1.0 | PART 5/5
-- FLOATING LOGO / INTRO / MINIMIZE / CLOSE
--==============================================================

--==============================================================
-- FLOATING LOGO GUI
--==============================================================

local FloatingGui = Instance.new("ScreenGui")
FloatingGui.Name = "HollowHubFloating"
FloatingGui.ResetOnSpawn = false
FloatingGui.IgnoreGuiInset = true
FloatingGui.DisplayOrder = 1001
FloatingGui.ZIndexBehavior = Enum.ZIndexBehavior.Sibling
FloatingGui.Parent = PlayerGui

local FloatingButton = Instance.new("ImageButton")
FloatingButton.Name = "HollowFloatingButton"
FloatingButton.Parent = FloatingGui
FloatingButton.Size = UDim2.fromOffset(56, 56)
FloatingButton.Position = UDim2.new(0, 18, 0.5, -28)
FloatingButton.BackgroundColor3 = Theme.Panel
FloatingButton.BackgroundTransparency = 0.05
FloatingButton.Image = LOGO_ID
FloatingButton.ScaleType = Enum.ScaleType.Fit
FloatingButton.AutoButtonColor = false
FloatingButton.Visible = false
FloatingButton.ZIndex = 20

Corner(FloatingButton, 18)

Stroke(
    FloatingButton,
    Theme.Chrome,
    1.5,
    0.12
)

Gradient(
    FloatingButton,
    Theme.Silver,
    Theme.Panel,
    45
)

--==============================================================
-- FLOATING BUTTON DRAG
--==============================================================

local floatingDragging = false
local floatingMoved = false
local floatingDragStart = nil
local floatingStartPosition = nil
local floatingInput = nil

local function IsFloatingInput(input)
    return input.UserInputType == Enum.UserInputType.MouseButton1
        or input.UserInputType == Enum.UserInputType.Touch
end

TrackConnection(FloatingButton.InputBegan:Connect(function(input)
    if not IsFloatingInput(input) then
        return
    end

    floatingDragging = true
    floatingMoved = false
    floatingDragStart = input.Position
    floatingStartPosition = FloatingButton.Position
    floatingInput = input
end))

TrackConnection(UIS.InputChanged:Connect(function(input)
    if not floatingDragging or not floatingDragStart then
        return
    end

    local isMouseMovement =
        input.UserInputType == Enum.UserInputType.MouseMovement

    local isTouchMovement =
        input.UserInputType == Enum.UserInputType.Touch
        and input == floatingInput

    if not isMouseMovement and not isTouchMovement then
        return
    end

    local delta = input.Position - floatingDragStart

    if math.abs(delta.X) > 5 or math.abs(delta.Y) > 5 then
        floatingMoved = true
    end

    if floatingMoved then
        FloatingButton.Position = UDim2.new(
            floatingStartPosition.X.Scale,
            floatingStartPosition.X.Offset + delta.X,
            floatingStartPosition.Y.Scale,
            floatingStartPosition.Y.Offset + delta.Y
        )
    end
end))

TrackConnection(UIS.InputEnded:Connect(function(input)
    if not floatingDragging then
        return
    end

    if input.UserInputType == Enum.UserInputType.MouseButton1
    or input.UserInputType == Enum.UserInputType.Touch then
        floatingDragging = false
        floatingInput = nil
    end
end))

--==============================================================
-- RESTORE HUB
--==============================================================

local minimized = false

local function RestoreHub()
    if HubClosed or not minimized then
        return
    end

    minimized = false
    FloatingButton.Visible = false

    Main.Visible = true
    Main.Size = UDim2.fromOffset(0, 0)

    Tween(
        Main,
        {
            Size = CurrentMainSize
        },
        0.35,
        Enum.EasingStyle.Back,
        Enum.EasingDirection.Out
    )

    Notify(
        "HOLLOW HUB",
        "Panel restored",
        2,
        "info"
    )
end

TrackConnection(FloatingButton.Activated:Connect(function()
    if floatingMoved then
        floatingMoved = false
        return
    end

    RestoreHub()
end))

--==============================================================
-- MINIMIZE
--==============================================================

TrackConnection(MinimizeButton.Activated:Connect(function()
    if HubClosed or minimized then
        return
    end

    minimized = true

    local closeTween = Tween(
        Main,
        {
            Size = UDim2.fromOffset(0, 0)
        },
        0.22,
        Enum.EasingStyle.Quad,
        Enum.EasingDirection.In
    )

    TrackConnection(closeTween.Completed:Connect(function()
        if HubClosed or not minimized then
            return
        end

        Main.Visible = false
        FloatingButton.Visible = true
    end))
end))

--==============================================================
-- CLOSE HUB
--==============================================================

local closing = false

local function CloseHub()
    if closing or HubClosed then
        return
    end

    closing = true
    HubClosed = true

    if StopAllFarms then
        StopAllFarms()
    end

    if RestoreFPSBoost then
        RestoreFPSBoost()
    end

    if SaveConfig then
        SaveConfig()
    end

    FloatingButton.Visible = false

    local closeTween = Tween(
        Main,
        {
            Size = UDim2.fromOffset(0, 0),
            BackgroundTransparency = 1
        },
        0.25,
        Enum.EasingStyle.Quad,
        Enum.EasingDirection.In
    )

    TrackConnection(closeTween.Completed:Connect(function()
        CleanupConnections()

        if FloatingGui then
            FloatingGui:Destroy()
        end

        if ScreenGui then
            ScreenGui:Destroy()
        end
    end))
end

TrackConnection(CloseButton.Activated:Connect(CloseHub))

--==============================================================
-- INTRO ANIMATION
--==============================================================

Main.Visible = true
Main.BackgroundTransparency = 1
Main.Size = UDim2.fromOffset(0, 0)

FloatingButton.Visible = false

local IntroOverlay = Instance.new("Frame")
IntroOverlay.Name = "HollowIntro"
IntroOverlay.Parent = ScreenGui
IntroOverlay.Size = UDim2.fromScale(1, 1)
IntroOverlay.BackgroundColor3 = Theme.Background
IntroOverlay.BackgroundTransparency = 0
IntroOverlay.BorderSizePixel = 0
IntroOverlay.ZIndex = 100

local IntroLogo = Instance.new("ImageLabel")
IntroLogo.Parent = IntroOverlay
IntroLogo.AnchorPoint = Vector2.new(0.5, 0.5)
IntroLogo.Position = UDim2.fromScale(0.5, 0.43)
IntroLogo.Size = UDim2.fromOffset(110, 110)
IntroLogo.BackgroundTransparency = 1
IntroLogo.Image = LOGO_ID
IntroLogo.ScaleType = Enum.ScaleType.Fit
IntroLogo.ZIndex = 101

local IntroTitle = Instance.new("TextLabel")
IntroTitle.Parent = IntroOverlay
IntroTitle.AnchorPoint = Vector2.new(0.5, 0.5)
IntroTitle.Position = UDim2.fromScale(0.5, 0.59)
IntroTitle.Size = UDim2.new(0.8, 0, 0, 34)
IntroTitle.BackgroundTransparency = 1
IntroTitle.Text = "HOLLOW HUB"
IntroTitle.TextColor3 = Theme.SilverLight
IntroTitle.TextSize = 21
IntroTitle.Font = Enum.Font.GothamBlack
IntroTitle.ZIndex = 101

local IntroVersion = Instance.new("TextLabel")
IntroVersion.Parent = IntroOverlay
IntroVersion.AnchorPoint = Vector2.new(0.5, 0.5)
IntroVersion.Position = UDim2.fromScale(0.5, 0.65)
IntroVersion.Size = UDim2.new(0.8, 0, 0, 22)
IntroVersion.BackgroundTransparency = 1
IntroVersion.Text = "BLACK CHROME  •  PREMIUM"
IntroVersion.TextColor3 = Theme.Muted
IntroVersion.TextSize = 9
IntroVersion.Font = Enum.Font.GothamMedium
IntroVersion.ZIndex = 101

IntroLogo.ImageTransparency = 1
IntroTitle.TextTransparency = 1
IntroVersion.TextTransparency = 1

local introIn = Tween(
    IntroLogo,
    {
        ImageTransparency = 0,
        Size = UDim2.fromOffset(125, 125)
    },
    0.55,
    Enum.EasingStyle.Back,
    Enum.EasingDirection.Out
)

Tween(
    IntroTitle,
    {
        TextTransparency = 0
    },
    0.45
)

Tween(
    IntroVersion,
    {
        TextTransparency = 0
    },
    0.55
)

introIn.Completed:Wait()

if not HubClosed then
    task.wait(0.65)

    local overlayOut = Tween(
        IntroOverlay,
        {
            BackgroundTransparency = 1
        },
        0.35
    )

    Tween(
        IntroLogo,
        {
            ImageTransparency = 1
        },
        0.25
    )

    Tween(
        IntroTitle,
        {
            TextTransparency = 1
        },
        0.25
    )

    Tween(
        IntroVersion,
        {
            TextTransparency = 1
        },
        0.25
    )

    overlayOut.Completed:Wait()

    if IntroOverlay and IntroOverlay.Parent then
        IntroOverlay:Destroy()
    end

    if not HubClosed then
        Main.BackgroundTransparency = 0
        Main.Size = UDim2.fromOffset(0, 0)

        Tween(
            Main,
            {
                Size = CurrentMainSize
            },
            0.45,
            Enum.EasingStyle.Back,
            Enum.EasingDirection.Out
        )
    end
end

--==============================================================
-- FINAL INITIALIZATION
--==============================================================

if not HubClosed then
    Main.Visible = true
    minimized = false

    Notify(
        "HOLLOW HUB v1.0",
        "Premium interface loaded successfully",
        3,
        "success"
    )
end

print("====================================")
print(" HOLLOW HUB v1.0 PREMIUM")
print(" BLACK CHROME EDITION")
print(" ANDROID + DELTA")
print(" ALL 5 PARTS LOADED")
print("====================================")

--==============================================================
-- END OF HOLLOW HUB v1.0 PREMIUM
--==============================================================
