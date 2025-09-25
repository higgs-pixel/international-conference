import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FileText, Eye, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const SummitPaper = () => {
  return (
    <Card className="conference-card bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
      <CardContent className="p-8">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-2">Summit Paper Collection</h3>
            <p className="text-muted-foreground">Access research papers and conference proceedings</p>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Button className="btn-conference flex-1">
            <FileText className="w-4 h-4 mr-2" />
            Download Papers
          </Button>
          <Link to="/tracks" className="flex-1">
            <Button variant="outline" className="btn-conference-outline w-full">
              <Eye className="w-4 h-4 mr-2" />
              View Tracks
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default SummitPaper;