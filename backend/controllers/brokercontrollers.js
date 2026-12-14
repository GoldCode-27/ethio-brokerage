const User = require('../models/User');
const Property = require('../models/Property');

// Generate broker reports
exports.generateReports = async (req, res) => {
    try {
        const { reportType, startDate, endDate } = req.body;
        
        let reportData = {};
        
        switch (reportType) {
            case 'sales':
                reportData = await generateSalesReport(startDate, endDate);
                break;
            case 'commissions':
                reportData = await generateCommissionReport(startDate, endDate);
                break;
            case 'performance':
                reportData = await generatePerformanceReport(startDate, endDate);
                break;
            default:
                return res.status(400).json({ 
                    success: false, 
                    message: "Invalid report type" 
                });
        }
        
        res.json({
            success: true,
            report: reportData,
            generatedAt: new Date()
        });
        
    } catch (error) {
        console.error("Generate reports error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};

// Helper functions for reports
const generateSalesReport = async (startDate, endDate) => {
    const dateFilter = {};
    if (startDate && endDate) {
        dateFilter.createdAt = {
            $gte: new Date(startDate),
            $lte: new Date(endDate)
        };
    }
    
    const totalProperties = await Property.countDocuments(dateFilter);
    const soldProperties = await Property.countDocuments({ 
        ...dateFilter, 
        status: 'sold' 
    });
    const totalRevenue = await Property.aggregate([
        { $match: { ...dateFilter, status: 'sold' } },
        { $group: { _id: null, total: { $sum: '$price' } } }
    ]);
    
    return {
        totalProperties,
        soldProperties,
        pendingProperties: totalProperties - soldProperties,
        totalRevenue: totalRevenue[0]?.total || 0,
        conversionRate: totalProperties > 0 ? (soldProperties / totalProperties * 100).toFixed(2) : 0
    };
};

const generateCommissionReport = async (startDate, endDate) => {
    // Calculate commissions based on sold properties
    const commissionRate = 0.025; // 2.5% commission
    
    const soldProperties = await Property.find({ 
        status: 'sold',
        ...(startDate && endDate ? {
            soldAt: {
                $gte: new Date(startDate),
                $lte: new Date(endDate)
            }
        } : {})
    });
    
    const totalCommission = soldProperties.reduce((sum, property) => {
        return sum + (property.price * commissionRate);
    }, 0);
    
    return {
        totalSales: soldProperties.length,
        totalCommission,
        commissionRate: `${commissionRate * 100}%`,
        properties: soldProperties.map(p => ({
            title: p.title,
            price: p.price,
            commission: p.price * commissionRate,
            soldAt: p.soldAt
        }))
    };
};

// Get broker dashboard
exports.getBrokerDashboard = async (req, res) => {
    try {
        const totalListings = await Property.countDocuments();
        const activeListings = await Property.countDocuments({ status: 'available' });
        const soldListings = await Property.countDocuments({ status: 'sold' });
        const totalClients = await User.countDocuments({ role: 'client', isActive: true });
        
        // Recent inquiries (you'll need to create an Inquiry model)
        const recentInquiries = []; // Placeholder for inquiry data
        
        res.json({
            success: true,
            dashboard: {
                totalListings,
                activeListings,
                soldListings,
                totalClients,
                recentInquiries
            }
        });
    } catch (error) {
        console.error("Get broker dashboard error:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
};