-- Example 1: Obfuscated print statement with string concatenation
_G["print"]("He".."ll".."o ".."Wo".."rld")

-- Example 2: Hex encoded string
local message = "\x48\x65\x6c\x6c\x6f"
((print))(message)

-- Example 3: Decimal escaped characters
local greeting = "\72\101\108\108\111"
_G["print"](greeting)

-- Example 4: Using string.char
local text = string.char(72, 101, 108, 108, 111, 32, 87, 111, 114, 108, 100)
print(text)

-- Example 5: Complex obfuscated function
local function obfuscated()
    local a = "\x57\x65\x6c".."co".."me"
    local b = string.char(116, 111)
    local c = " Luau"
    (((_G["print"])))(a.." "..b..c)
end

obfuscated()

-- Example 6: Obfuscated variable access
local data = { ["name"] = "Test", ["value"] = 123 }
print(data["name"])
print(data["value"])
