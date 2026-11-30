
--==============================================================
-- HOLLOW HUB v1.2 | PART 0/5
-- KEY SYSTEM | BLACK GLASS
-- EXECUTE BEFORE PART 1/5
--==============================================================

do
    -- SERVICES
    local Players = game:GetService("Players")
    local HttpService = game:GetService("HttpService")
    local TweenService = game:GetService("TweenService")

    local LocalPlayer = Players.LocalPlayer
    local PlayerGui = LocalPlayer:WaitForChild("PlayerGui")

    -- API
    local API_URL = "https://lol-production-19025726.up.railway.app/v1/keys/validate"

    local Authorized = false
    local Checking = false

    -- REQUEST SUPPORT
    local requestFunction

    if syn and type(syn.request) == "function" then
        requestFunction = syn.request
    elseif http and type(http.request) == "function" then
        requestFunction = http.request
    elseif type(http_request) == "function" then
        requestFunction = http_request
    elseif type(request) == "function" then
        requestFunction = request
    end

    -- GUI
    local ScreenGui = Instance.new("ScreenGui")
    ScreenGui.Name = "HollowHubKeySystem"
    ScreenGui.ResetOnSpawn = false
    ScreenGui.IgnoreGuiInset = true
    ScreenGui.DisplayOrder = 999
    ScreenGui.Parent = PlayerGui

    local Main = Instance.new("Frame")
    Main.Name = "Main"
    Main.Size = UDim2.new(0, 340, 0, 255)
    Main.Position = UDim2.new(0.5, -170, 0.5, -127)
    Main.BackgroundColor3 = Color3.fromRGB(9, 9, 12)
    Main.BorderSizePixel = 0
    Main.Parent = ScreenGui

    local MainCorner = Instance.new("UICorner")
    MainCorner.CornerRadius = UDim.new(0, 12)
    MainCorner.Parent = Main

    local MainStroke = Instance.new("UIStroke")
    MainStroke.Color = Color3.fromRGB(145, 145, 155)
    MainStroke.Transparency = 0.35
    MainStroke.Thickness = 1.2
    MainStroke.Parent = Main

    local Scale = Instance.new("UIScale")
    Scale.Scale = math.clamp(
        workspace.CurrentCamera.ViewportSize.X / 420,
        0.78,
        1
    )
    Scale.Parent = Main

    local Title = Instance.new("TextLabel")
    Title.Size = UDim2.new(1, -30, 0, 35)
    Title.Position = UDim2.new(0, 15, 0, 18)
    Title.BackgroundTransparency = 1
    Title.Text = "H O L L O W   H U B"
    Title.TextColor3 = Color3.fromRGB(235, 235, 240)
    Title.TextSize = 19
    Title.Font = Enum.Font.GothamBold
    Title.Parent = Main

    local Subtitle = Instance.new("TextLabel")
    Subtitle.Size = UDim2.new(1, -30, 0, 25)
    Subtitle.Position = UDim2.new(0, 15, 0, 55)
    Subtitle.BackgroundTransparency = 1
    Subtitle.Text = "KEY AUTHENTICATION"
    Subtitle.TextColor3 = Color3.fromRGB(135, 135, 145)
    Subtitle.TextSize = 10
    Subtitle.Font = Enum.Font.GothamMedium
    Subtitle.Parent = Main

    local KeyBox = Instance.new("TextBox")
    KeyBox.Size = UDim2.new(1, -40, 0, 43)
    KeyBox.Position = UDim2.new(0, 20, 0, 98)
    KeyBox.BackgroundColor3 = Color3.fromRGB(20, 20, 25)
    KeyBox.BorderSizePixel = 0
    KeyBox.PlaceholderText = "HOLLOW-XXXXXX-XXXXXX-XXXXXX"
    KeyBox.PlaceholderColor3 = Color3.fromRGB(95, 95, 105)
    KeyBox.Text = ""
    KeyBox.TextColor3 = Color3.fromRGB(240, 240, 245)
    KeyBox.TextSize = 12
    KeyBox.Font = Enum.Font.GothamMedium
    KeyBox.ClearTextOnFocus = false
    KeyBox.Parent = Main

    local BoxCorner = Instance.new("UICorner")
    BoxCorner.CornerRadius = UDim.new(0, 7)
    BoxCorner.Parent = KeyBox

    local BoxStroke = Instance.new("UIStroke")
    BoxStroke.Color = Color3.fromRGB(75, 75, 85)
    BoxStroke.Transparency = 0.3
    BoxStroke.Parent = KeyBox

    local Verify = Instance.new("TextButton")
    Verify.Size = UDim2.new(1, -40, 0, 40)
    Verify.Position = UDim2.new(0, 20, 0, 155)
    Verify.BackgroundColor3 = Color3.fromRGB(205, 205, 215)
    Verify.BorderSizePixel = 0
    Verify.Text = "VERIFY KEY"
    Verify.TextColor3 = Color3.fromRGB(10, 10, 13)
    Verify.TextSize = 12
    Verify.Font = Enum.Font.GothamBold
    Verify.AutoButtonColor = false
    Verify.Parent = Main

    local VerifyCorner = Instance.new("UICorner")
    VerifyCorner.CornerRadius = UDim.new(0, 7)
    VerifyCorner.Parent = Verify

    local Status = Instance.new("TextLabel")
    Status.Size = UDim2.new(1, -30, 0, 28)
    Status.Position = UDim2.new(0, 15, 0, 207)
    Status.BackgroundTransparency = 1
    Status.Text = "Enter your access key"
    Status.TextColor3 = Color3.fromRGB(145, 145, 155)
    Status.TextSize = 10
    Status.Font = Enum.Font.Gotham
    Status.Parent = Main

    -- ANIMATION
    Main.BackgroundTransparency = 1
    Main.Position = UDim2.new(0.5, -170, 0.5, -115)

    TweenService:Create(
        Main,
        TweenInfo.new(0.35, Enum.EasingStyle.Quart, Enum.EasingDirection.Out),
        {
            BackgroundTransparency = 0,
            Position = UDim2.new(0.5, -170, 0.5, -127)
        }
    ):Play()

    -- KEY FORMAT CHECK
    local function IsValidKey(key)
        local a, b, c = key:match(
            "^HOLLOW%-([A-F0-9]+)%-([A-F0-9]+)%-([A-F0-9]+)$"
        )

        return a and b and c
            and #a == 6
            and #b == 6
            and #c == 6
    end

    -- STATUS
    local function SetStatus(message, color)
        Status.Text = message
        Status.TextColor3 = color
    end

    -- VALIDATION
    Verify.MouseButton1Click:Connect(function()
        if Checking or Authorized then
            return
        end

        Checking = true
        Verify.Text = "VERIFYING..."
        Verify.BackgroundColor3 = Color3.fromRGB(125, 125, 135)

        local key = string.upper(
            string.gsub(KeyBox.Text, "%s+", "")
        )

        if not IsValidKey(key) then
            SetStatus(
                "Invalid key format.",
                Color3.fromRGB(255, 100, 100)
            )

            Verify.Text = "VERIFY KEY"
            Verify.BackgroundColor3 = Color3.fromRGB(205, 205, 215)
            Checking = false
            return
        end

        if not requestFunction then
            SetStatus(
                "Executor does not support HTTP requests.",
                Color3.fromRGB(255, 100, 100)
            )

            Verify.Text = "VERIFY KEY"
            Verify.BackgroundColor3 = Color3.fromRGB(205, 205, 215)
            Checking = false
            return
        end

        SetStatus(
            "Connecting to authentication server...",
            Color3.fromRGB(190, 190, 200)
        )

        local success, response = pcall(function()
            return requestFunction({
                Url = API_URL,
                Method = "POST",
                Headers = {
                    ["Content-Type"] = "application/json"
                },
                Body = HttpService:JSONEncode({
                    key = key,
                    userId = tostring(LocalPlayer.UserId)
                })
            })
        end)

        if not success or type(response) ~= "table" then
            SetStatus(
                "Connection failed. Try again.",
                Color3.fromRGB(255, 100, 100)
            )
        else
            local decoded

            local decodeSuccess = pcall(function()
                decoded = HttpService:JSONDecode(
                    response.Body or ""
                )
            end)

            if decodeSuccess and type(decoded) == "table"
                and decoded.valid == true then

                Authorized = true

                SetStatus(
                    "Access authorized!",
                    Color3.fromRGB(120, 255, 160)
                )

                Verify.Text = "ACCESS GRANTED"

                task.wait(0.6)
                ScreenGui:Destroy()

            else
                local errorMessage = "Key rejected."

                if decodeSuccess and type(decoded) == "table"
                    and type(decoded.error) == "string" then
                    errorMessage = decoded.error
                end

                SetStatus(
                    errorMessage,
                    Color3.fromRGB(255, 100, 100)
                )
            end
        end

        if not Authorized then
            Verify.Text = "VERIFY KEY"
            Verify.BackgroundColor3 = Color3.fromRGB(205, 205, 215)
        end

        Checking = false
    end)

    -- WAIT FOR AUTHORIZATION
    repeat
        task.wait(0.1)
    until Authorized
end

--==============================================================
-- AUTHORIZED
-- CONTINUE WITH PART 1/5 BELOW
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
local HUB_VERSION = "1.2 PREMIUM"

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

--==============================================================
-- RESPONSIVE SCALING
--==============================================================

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
-- HOLLOW HUB v1.2 | PART 2/5
-- NAVIGATION / HOME / PLAYER
--==============================================================

--==============================================================
-- PAGE SYSTEM
--==============================================================

local Pages = {}
local NavigationButtons = {}
local CurrentPage = nil

local PageContainer = Instance.new("Frame")
PageContainer.Name = "PageContainer"
PageContainer.Parent = Content
PageContainer.Position = UDim2.fromOffset(12, 12)
PageContainer.Size = UDim2.new(1, -24, 1, -24)
PageContainer.BackgroundTransparency = 1
PageContainer.ClipsDescendants = true

local function CreatePage(name)
    local page = Instance.new("ScrollingFrame")
    page.Name = name
    page.Parent = PageContainer
    page.Size = UDim2.fromScale(1, 1)
    page.BackgroundTransparency = 1
    page.BorderSizePixel = 0
    page.ScrollBarThickness = 3
    page.ScrollBarImageColor3 = Theme.Silver
    page.CanvasSize = UDim2.new(0, 0, 0, 0)
    page.AutomaticCanvasSize = Enum.AutomaticSize.Y
    page.Visible = false

    local layout = Instance.new("UIListLayout")
    layout.Parent = page
    layout.Padding = UDim.new(0, 10)
    layout.SortOrder = Enum.SortOrder.LayoutOrder

    local padding = Instance.new("UIPadding")
    padding.Parent = page
    padding.PaddingBottom = UDim.new(0, 12)
    padding.PaddingRight = UDim.new(0, 5)

    Pages[name] = page
    return page
end

local function PageTitle(parent, title, subtitle)
    local container = Instance.new("Frame")
    container.Parent = parent
    container.Size = UDim2.new(1, 0, 0, 58)
    container.BackgroundTransparency = 1

    local titleLabel = Label(
        container,
        title,
        18,
        Theme.SilverLight,
        Enum.Font.GothamBlack
    )

    titleLabel.Size = UDim2.new(1, 0, 0, 27)

    local subtitleLabel = Label(
        container,
        subtitle or "",
        9,
        Theme.Muted,
        Enum.Font.GothamMedium
    )

    subtitleLabel.Position = UDim2.fromOffset(0, 29)
    subtitleLabel.Size = UDim2.new(1, 0, 0, 20)

    return container
end

local function Section(parent, title)
    local section = Instance.new("Frame")
    section.Parent = parent
    section.Size = UDim2.new(1, 0, 0, 28)
    section.BackgroundTransparency = 1

    local label = Label(
        section,
        string.upper(title),
        9,
        Theme.Silver,
        Enum.Font.GothamBold
    )

    label.Size = UDim2.fromScale(1, 1)

    return section
end

--==============================================================
-- PAGES
--==============================================================

local HomePage = CreatePage("Home")
local PlayerPage = CreatePage("Player")
local AutoFarmPage = CreatePage("Auto Farm")
local TeleportPage = CreatePage("Teleport")
local SettingsPage = CreatePage("Settings")

--==============================================================
-- NAVIGATION
--==============================================================

local NavigationHolder = Instance.new("Frame")
NavigationHolder.Name = "Navigation"
NavigationHolder.Parent = Sidebar
NavigationHolder.Position = UDim2.fromOffset(9, 17)
NavigationHolder.Size = UDim2.new(1, -18, 1, -34)
NavigationHolder.BackgroundTransparency = 1

local NavigationLayout = Instance.new("UIListLayout")
NavigationLayout.Parent = NavigationHolder
NavigationLayout.Padding = UDim.new(0, 7)
NavigationLayout.SortOrder = Enum.SortOrder.LayoutOrder

local function SelectPage(pageName)
    local page = Pages[pageName]

    if not page then
        return
    end

    CurrentPage = pageName

    for name, otherPage in pairs(Pages) do
        otherPage.Visible = (name == pageName)
    end

    for name, button in pairs(NavigationButtons) do
        local selected = (name == pageName)

        Tween(button, {
            BackgroundColor3 = selected
                and Theme.PanelHover
                or Theme.Panel
        }, 0.16)

        local indicator = button:FindFirstChild("Indicator")

        if indicator then
            Tween(indicator, {
                BackgroundTransparency = selected and 0 or 1
            }, 0.16)
        end

        local text = button:FindFirstChild("ButtonText")

        if text then
            Tween(text, {
                TextColor3 = selected
                    and Theme.SilverLight
                    or Theme.Muted
            }, 0.16)
        end
    end
end

local function AddNavigation(name, symbol)
    local button = Instance.new("TextButton")
    button.Name = name .. "Navigation"
    button.Parent = NavigationHolder
    button.Size = UDim2.new(1, 0, 0, 39)
    button.BackgroundColor3 = Theme.Panel
    button.BorderSizePixel = 0
    button.Text = ""
    button.AutoButtonColor = false

    Corner(button, 7)

    local indicator = Instance.new("Frame")
    indicator.Name = "Indicator"
    indicator.Parent = button
    indicator.Position = UDim2.fromOffset(0, 8)
    indicator.Size = UDim2.new(0, 3, 1, -16)
    indicator.BackgroundColor3 = Theme.SilverLight
    indicator.BackgroundTransparency = 1
    indicator.BorderSizePixel = 0

    Corner(indicator, 3)

    local iconLabel = Label(
        button,
        symbol,
        13,
        Theme.Silver,
        Enum.Font.GothamBold
    )

    iconLabel.Position = UDim2.fromOffset(12, 0)
    iconLabel.Size = UDim2.fromOffset(20, 39)
    iconLabel.TextXAlignment = Enum.TextXAlignment.Center

    local text = Label(
        button,
        name,
        10,
        Theme.Muted,
        Enum.Font.GothamBold
    )

    text.Name = "ButtonText"
    text.Position = UDim2.fromOffset(39, 0)
    text.Size = UDim2.new(1, -45, 1, 0)

    NavigationButtons[name] = button

    TrackConnection(button.MouseButton1Click:Connect(function()
        SelectPage(name)
    end))

    return button
end

AddNavigation("Home", "⌂")
AddNavigation("Player", "◈")
AddNavigation("Auto Farm", "✦")
AddNavigation("Teleport", "➤")
AddNavigation("Settings", "⚙")

--==============================================================
-- HOME PAGE
-- Reserved for external information and links
--==============================================================

PageTitle(
    HomePage,
    "Welcome",
    "WELCOME TO HOLLOW HUB"
)

local HomeBanner = Instance.new("Frame")
HomeBanner.Parent = HomePage
HomeBanner.Size = UDim2.new(1, 0, 0, 115)
HomeBanner.BackgroundColor3 = Theme.Panel
HomeBanner.BorderSizePixel = 0
HomeBanner.ClipsDescendants = true

Corner(HomeBanner, 10)
Stroke(HomeBanner, Theme.Border, 1, 0.15)

local BannerImage = Instance.new("ImageLabel")
BannerImage.Parent = HomeBanner
BannerImage.Size = UDim2.fromScale(1, 1)
BannerImage.BackgroundTransparency = 1
BannerImage.Image = BANNER_ID
BannerImage.ScaleType = Enum.ScaleType.Crop
BannerImage.ImageTransparency = 0.12

local BannerOverlay = Instance.new("Frame")
BannerOverlay.Parent = HomeBanner
BannerOverlay.Size = UDim2.fromScale(1, 1)
BannerOverlay.BackgroundColor3 = Theme.Background
BannerOverlay.BackgroundTransparency = 0.35
BannerOverlay.BorderSizePixel = 0

local BannerTitle = Label(
    BannerOverlay,
    "HOLLOW HUB",
    20,
    Theme.White,
    Enum.Font.GothamBlack
)

BannerTitle.Position = UDim2.fromOffset(15, 27)
BannerTitle.Size = UDim2.new(1, -30, 0, 28)
BannerTitle.ZIndex = 3

local BannerSubtitle = Label(
    BannerOverlay,
    "MORE THAN JUST A HUB",
    9,
    Theme.SilverLight,
    Enum.Font.GothamMedium
)

BannerSubtitle.Position = UDim2.fromOffset(16, 58)
BannerSubtitle.Size = UDim2.new(1, -30, 0, 20)
BannerSubtitle.ZIndex = 3

Section(HomePage, "INFORMATION")

local HomeInfo = Instance.new("Frame")
HomeInfo.Parent = HomePage
HomeInfo.Size = UDim2.new(1, 0, 0, 62)
HomeInfo.BackgroundColor3 = Theme.Panel
HomeInfo.BorderSizePixel = 0

Corner(HomeInfo, 8)
Stroke(HomeInfo, Theme.Border, 1, 0.2)

local InfoTitle = Label(
    HomeInfo,
    "HOLLOW HUB " .. HUB_VERSION,
    11,
    Theme.SilverLight,
    Enum.Font.GothamBold
)

InfoTitle.Position = UDim2.fromOffset(12, 9)
InfoTitle.Size = UDim2.new(1, -24, 0, 20)

local InfoDescription = Label(
    HomeInfo,
    "External links and community information will appear here.",
    9,
    Theme.Muted
)

InfoDescription.Position = UDim2.fromOffset(12, 31)
InfoDescription.Size = UDim2.new(1, -24, 0, 20)
InfoDescription.TextWrapped = true

--==============================================================
-- PLAYER PAGE
-- ONLY MONEY / GEMS / REBIRTHS / RUNTIME
--==============================================================

PageTitle(
    PlayerPage,
    "Player",
    "PLAYER STATISTICS"
)

Section(PlayerPage, "CURRENT STATISTICS")

local function CreateStatCard(title, initialValue, symbol)
    local card = Instance.new("Frame")
    card.Parent = PlayerPage
    card.Size = UDim2.new(1, 0, 0, 66)
    card.BackgroundColor3 = Theme.Panel
    card.BorderSizePixel = 0

    Corner(card, 9)
    Stroke(card, Theme.Border, 1, 0.2)

    local icon = Label(
        card,
        symbol,
        17,
        Theme.Silver,
        Enum.Font.GothamBold
    )

    icon.Position = UDim2.fromOffset(13, 0)
    icon.Size = UDim2.fromOffset(28, 66)
    icon.TextXAlignment = Enum.TextXAlignment.Center

    local name = Label(
        card,
        title,
        9,
        Theme.Muted,
        Enum.Font.GothamBold
    )

    name.Position = UDim2.fromOffset(50, 10)
    name.Size = UDim2.new(1, -65, 0, 17)

    local value = Label(
        card,
        initialValue or "Loading...",
        15,
        Theme.SilverLight,
        Enum.Font.GothamBlack
    )

    value.Position = UDim2.fromOffset(50, 29)
    value.Size = UDim2.new(1, -65, 0, 25)

    return value
end

local MoneyValue = CreateStatCard("MONEY", "...", "$")
local GemsValue = CreateStatCard("GEMS", "...", "◆")
local RebirthValue = CreateStatCard("REBIRTHS", "...", "↻")
local RuntimeValue = CreateStatCard("SESSION TIME", "00:00:00", "◷")

--==============================================================
-- STAT DISCOVERY
--==============================================================

local function FindStatValue(names)
    local containers = {
        Player:FindFirstChild("leaderstats"),
        Player:FindFirstChild("Data"),
        Player:FindFirstChild("Stats")
    }

    for _, container in ipairs(containers) do
        if container then
            for _, name in ipairs(names) do
                local value = container:FindFirstChild(name, true)

                if value and (
                    value:IsA("IntValue")
                    or value:IsA("NumberValue")
                    or value:IsA("StringValue")
                ) then
                    return value
                end
            end
        end
    end

    return nil
end

local function ReadStat(names)
    local valueObject = FindStatValue(names)

    if not valueObject then
        return "N/A"
    end

    local value = valueObject.Value

    if type(value) == "number" then
        return tostring(math.floor(value))
    end

    return tostring(value)
end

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

local function UpdatePlayerStats()
    MoneyValue.Text = ReadStat({
        "Money",
        "Coins",
        "Cash",
        "Gold"
    })

    GemsValue.Text = ReadStat({
        "Gems",
        "Gem",
        "Crystals"
    })

    RebirthValue.Text = ReadStat({
        "Rebirths",
        "Rebirth",
        "RebirthCount"
    })

    RuntimeValue.Text = FormatRuntime(
        os.clock() - SCRIPT_START_TIME
    )
end

UpdatePlayerStats()

TrackConnection(RunService.Heartbeat:Connect(function()
    if HubClosed then
        return
    end

    if math.floor(os.clock()) % 2 == 0 then
        UpdatePlayerStats()
        task.wait(1)
    end
end))

--==============================================================
-- INITIAL PAGE
--==============================================================

SelectPage("Home")

Notify(
    "HOLLOW HUB",
    "Interface loaded successfully.",
    3,
    "success"
)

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
-- HOLLOW HUB v1.2 | PART 4/5
-- TELEPORT / SETTINGS
-- NO SPEED JUNGLE
--==============================================================

--==============================================================
-- TELEPORT PAGE
--==============================================================

local TeleportPage = Pages["Teleport"]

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

Section(TeleportPage, "DESTINATIONS")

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
        ["Magma"] = "infernoCaveToMagmaCity",
        ["Snow"] = "mysteriousCaveToSnowCity",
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

        warn("[HOLLOW HUB] Teleport:", errorMessage)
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
        Name = "Magma",
        Description = "Magma world"
    },
    {
        Name = "Snow",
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
-- SETTINGS PAGE
-- ONLY SERVER HOP + FPS BOOST
--==============================================================

local SettingsPage = Pages["Settings"]

PageTitle(
    SettingsPage,
    "Settings",
    "PERFORMANCE CONTROL"
)

--==============================================================
-- SERVER HOP
--==============================================================

Section(SettingsPage, "SERVER CONTROL")

local ServerCard = MakeCard(SettingsPage, 90)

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
    "Find a less populated public server",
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

    task.spawn(function()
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
                    table.insert(candidates, {
                        id = server.id,
                        players = server.playing
                    })
                end
            end

            if #candidates == 0 then
                error("No available servers found")
            end

            -- Prefer the least populated servers.
            table.sort(candidates, function(a, b)
                return a.players < b.players
            end)

            local serverId = candidates[1].id

            TeleportService:TeleportToPlaceInstance(
                game.PlaceId,
                serverId,
                Player
            )
        end)

        if not success then
            ServerHopButton.Text = "FAILED"

            warn("[HOLLOW HUB] Server Hop:", result)

            Notify(
                "SERVER HOP ERROR",
                tostring(result),
                3,
                "error"
            )

            task.wait(2)

            if ServerHopButton.Parent and not HubClosed then
                ServerHopButton.Text = "HOP"
            end
        else
            ServerHopButton.Text = "CONNECTING..."

            Notify(
                "SERVER HOP",
                "Connecting to another server...",
                3,
                "success"
            )
        end

        hopping = false
    end)
end))

--==============================================================
-- FPS BOOST
--==============================================================

Section(SettingsPage, "PERFORMANCE")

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
-- END OF PART 4/5
-- NEXT: PART 5/5 - FLOATING / INTRO / CLOSE
--==============================================================
--==============================================================
-- HOLLOW HUB v1.2 | PART 5/5
-- FLOATING LOGO / INTRO / MINIMIZE / CLOSE
--==============================================================

--==============================================================
-- FLOATING GUI
--==============================================================

local FloatingGui = Instance.new("ScreenGui")
FloatingGui.Name = "HollowHubFloating"
FloatingGui.ResetOnSpawn = false
FloatingGui.IgnoreGuiInset = true
FloatingGui.DisplayOrder = 1000
FloatingGui.Parent = PlayerGui

local FloatingButton = Instance.new("ImageButton")
FloatingButton.Name = "HollowFloatingLogo"
FloatingButton.Parent = FloatingGui
FloatingButton.Size = UDim2.fromOffset(55, 55)
FloatingButton.Position = UDim2.new(0, 18, 0.55, 0)
FloatingButton.BackgroundColor3 = Theme.Panel
FloatingButton.BackgroundTransparency = 0.05
FloatingButton.BorderSizePixel = 0
FloatingButton.Image = LOGO_ID
FloatingButton.ScaleType = Enum.ScaleType.Fit
FloatingButton.Visible = false
FloatingButton.AutoButtonColor = false

Corner(FloatingButton, 16)
Stroke(FloatingButton, Theme.Chrome, 1.5, 0.15)

--==============================================================
-- FLOATING DRAG SYSTEM
--==============================================================

local dragging = false
local dragInput
local dragStart
local startPosition

local function UpdateFloatingDrag(input)
    local delta = input.Position - dragStart

    FloatingButton.Position = UDim2.new(
        startPosition.X.Scale,
        startPosition.X.Offset + delta.X,
        startPosition.Y.Scale,
        startPosition.Y.Offset + delta.Y
    )
end

TrackConnection(FloatingButton.InputBegan:Connect(function(input)
    if input.UserInputType == Enum.UserInputType.MouseButton1
    or input.UserInputType == Enum.UserInputType.Touch then

        dragging = true
        dragStart = input.Position
        startPosition = FloatingButton.Position

        input.Changed:Connect(function()
            if input.UserInputState == Enum.UserInputState.End then
                dragging = false
            end
        end)
    end
end))

TrackConnection(FloatingButton.InputChanged:Connect(function(input)
    if input.UserInputType == Enum.UserInputType.MouseMovement
    or input.UserInputType == Enum.UserInputType.Touch then
        dragInput = input
    end
end))

TrackConnection(UIS.InputChanged:Connect(function(input)
    if dragging and (
        input.UserInputType == Enum.UserInputType.MouseMovement
        or input.UserInputType == Enum.UserInputType.Touch
    ) then
        UpdateFloatingDrag(input)
    end
end))

--==============================================================
-- MINIMIZE
--==============================================================

local minimized = false

local function MinimizeHub()
    if minimized or HubClosed then
        return
    end

    minimized = true

    local tween = Tween(
        Main,
        {
            Size = UDim2.fromOffset(0, 0),
            BackgroundTransparency = 1
        },
        0.25,
        Enum.EasingStyle.Back,
        Enum.EasingDirection.In
    )

    tween.Completed:Wait()

    if HubClosed then
        return
    end

    Main.Visible = false
    Main.Size = CurrentMainSize
    Main.BackgroundTransparency = 0

    FloatingButton.Visible = true
end

local function RestoreHub()
    if not minimized or HubClosed then
        return
    end

    minimized = false

    FloatingButton.Visible = false

    Main.Visible = true
    Main.Size = UDim2.fromOffset(0, 0)
    Main.BackgroundTransparency = 1

    Tween(
        Main,
        {
            Size = CurrentMainSize,
            BackgroundTransparency = 0
        },
        0.3,
        Enum.EasingStyle.Back,
        Enum.EasingDirection.Out
    )
end

TrackConnection(MinimizeButton.Activated:Connect(MinimizeHub))

TrackConnection(FloatingButton.Activated:Connect(function()
    RestoreHub()
end))

--==============================================================
-- CLOSE HUB
--==============================================================

local function CloseHub()
    if HubClosed then
        return
    end

    HubClosed = true

    -- Stop all farms.
    if StopAllFarms then
        pcall(StopAllFarms)
    end

    -- Restore FPS settings.
    if RestoreFPSBoost then
        pcall(RestoreFPSBoost)
    end

    -- Save configuration.
    if SaveConfig then
        pcall(SaveConfig)
    end

    -- Disconnect tracked connections.
    CleanupConnections()

    -- Destroy interfaces.
    if FloatingGui and FloatingGui.Parent then
        FloatingGui:Destroy()
    end

    if ScreenGui and ScreenGui.Parent then
        ScreenGui:Destroy()
    end

    print("[HOLLOW HUB] Closed successfully.")
end

TrackConnection(CloseButton.Activated:Connect(CloseHub))

--==============================================================
-- MAIN WINDOW DRAG
--==============================================================

local mainDragging = false
local mainDragStart
local mainStartPosition

TrackConnection(Header.InputBegan:Connect(function(input)
    if input.UserInputType == Enum.UserInputType.MouseButton1
    or input.UserInputType == Enum.UserInputType.Touch then

        mainDragging = true
        mainDragStart = input.Position
        mainStartPosition = Main.Position
    end
end))

TrackConnection(Header.InputEnded:Connect(function(input)
    if input.UserInputType == Enum.UserInputType.MouseButton1
    or input.UserInputType == Enum.UserInputType.Touch then
        mainDragging = false
    end
end))

TrackConnection(UIS.InputChanged:Connect(function(input)
    if mainDragging and (
        input.UserInputType == Enum.UserInputType.MouseMovement
        or input.UserInputType == Enum.UserInputType.Touch
    ) then

        local delta = input.Position - mainDragStart

        Main.Position = UDim2.new(
            mainStartPosition.X.Scale,
            mainStartPosition.X.Offset + delta.X,
            mainStartPosition.Y.Scale,
            mainStartPosition.Y.Offset + delta.Y
        )
    end
end))

--==============================================================
-- INTRO ANIMATION
--==============================================================

Main.Visible = true
Main.Size = UDim2.fromOffset(580, 370)
Main.BackgroundTransparency = 1

Tween(
    Main,
    {
        Size = CurrentMainSize,
        BackgroundTransparency = 0
    },
    0.45,
    Enum.EasingStyle.Back,
    Enum.EasingDirection.Out
)

--==============================================================
-- FINAL INITIALIZATION
--==============================================================

task.delay(0.5, function()
    if not HubClosed then
        Notify(
            "HOLLOW HUB",
            "All systems initialized.",
            3,
            "success"
        )
    end
end)

print("========================================")
print("       HOLLOW HUB " .. HUB_VERSION)
print("       ALL PARTS LOADED")
print("========================================")

--==============================================================
-- END OF PART 5/5
-- HOLLOW HUB INITIALIZATION COMPLETE
--==============================================================
