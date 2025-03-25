/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { useState, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, Copy, Download } from "lucide-react";
import { toast } from "sonner";
import { presetTemplates } from "@/lib/constants";
import PresetTemplateGrid from "./PresetTemplateGrid";
import html2canvas from 'html2canvas';

export default function SvgGenerator() {
  const [text, setText] = useState("");
  const [selectedStyle, setSelectedStyle] = useState(""); // 当前选中的风格
  const [svg, setSvg] = useState("");
  const [loading, setLoading] = useState(false);
  const svgRef = useRef<HTMLDivElement>(null);

  const onSubmit = async () => {
    if (!text) {
      toast.error("请输入内容");
      return;
    }
    if (!selectedStyle) {
      toast.error("请选择一种风格");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: text,
          style_type: selectedStyle, // 将选中的风格作为参数传递
        }),
      });

      const data = await response.json();

      if (data.htmlContent) {
        setSvg(data.htmlContent);
        toast.success("HTML 生成成功");
      } else {
        toast.error("无法生成 HTML");
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("生成过程中出现错误");
    } finally {
      setLoading(false);
    }
  };

const downloadImage = () => {
  if (!svgRef.current) {
    toast.error("SVG 元素未找到");
    return;
  }

  const svgElement = svgRef.current;
  // 使用html2canvas替代之前的手动转换方法
  html2canvas(svgElement, {
    scale: 4, // 高分辨率
    useCORS: true, // 处理跨域图像
    backgroundColor: null, // 保留透明背景
    imageTimeout: 1000, // 增加图像加载超时时间
    removeContainer: true, // 渲染后移除临时容器
  }).then(canvas => {
    // 将canvas转换为blob
    canvas.toBlob((blob) => {
      if (!blob) {
        toast.error("无法创建图片");
        return;
      }

      // 创建下载链接
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "generated.png";
      a.click();

      // 清理资源
      URL.revokeObjectURL(url);
    }, "image/png", 1.0);
  }).catch(error => {
    console.error("导出图片失败:", error);
    toast.error("导出图片失败");
  });
};

const copyImageToClipboard = async () => {
  if (!svgRef.current) {
    toast.error("SVG 元素未找到");
    return;
  }

  try {
    const svgElement = svgRef.current;
    // 使用html2canvas生成高清图片
    const canvas = await html2canvas(svgElement, {
      scale: 4, // 高分辨率
      useCORS: true, // 处理跨域图像
      backgroundColor: null, // 保留透明背景
      imageTimeout: 1000, // 增加图像加载超时时间
      removeContainer: true
    });

    // 将canvas转换为blob
    const blob = await new Promise<Blob>((resolve) => {
      canvas.toBlob(resolve as BlobCallback, "image/png", 1.0);
    });

    // 写入剪贴板
    await navigator.clipboard.write([
      new ClipboardItem({ "image/png": blob })
    ]);

    toast.success("高清图片已复制到剪贴板");
  } catch (error) {
    console.error("复制图片失败:", error);
    toast.error("复制图片失败");
  }
};

  const handleTemplateSelect = (template: { prompt: string; svg: string }) => {
    setText(template.prompt);
    setSvg(template.svg);
    toast.success("模板已加载");
  };

  return (
    <div className="md:container  p-4 md:p-8 min-h-[63vh]">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-1/2">
          <Card className="h-full shadow-sm hover:shadow-md transition-shadow duration-300 hover:border-blue-300">
            <CardContent className="space-y-6 p-6">
              <h2 className="text-2xl font-bold mb-4">
                一键智能排版｜助力内容高效传播
              </h2>

              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-gray-600">
                  内容输入
                </h3>
                <Input
                  type="text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="输入想要发布的内容"
                  className="text-lg focus:ring-2 focus:ring-blue-200"
                />
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-gray-600">
                  风格选择
                </h3>
                <div className="flex flex-wrap gap-2">
                  {presetTemplates.map((item) => (
                    <Button
                      key={item.prompt}
                      variant={selectedStyle === item.prompt ? "default" : "outline"}
                      onClick={() => {
                        setSvg(item.svg);
                        setSelectedStyle(item.prompt); // 更新选中的风格
                        // toast.success(`已选择风格：${item.prompt}`);
                      }}
                      className="text-sm hover:bg-blue-100"
                    >
                      {item.prompt}
                    </Button>
                  ))}
                </div>
              </div>

              <Button
                onClick={onSubmit}
                className="w-full text-lg bg-blue-600 hover:bg-blue-700 text-white"
                disabled={loading}
              >
                {loading ? (
                  <Loader2 className="animate-spin w-5 h-5 mr-2" />
                ) : (
                  "智能排版"
                )}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="w-full md:w-1/2">
          {loading ? (
            <Card className="h-full shadow-sm hover:shadow-md transition-shadow duration-300 hover:border-blue-300 py-8 md:py-10">
              <CardContent className="flex items-center justify-center h-full">
                <div className="animate-pulse flex space-x-4">
                  <div className="rounded-full bg-slate-300 h-10 w-10"></div>
                  <div className="flex-1 space-y-6 py-1">
                    <div className="h-2 bg-slate-300 rounded"></div>
                    <div className="space-y-3">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="h-2 bg-slate-300 rounded col-span-2"></div>
                        <div className="h-2 bg-slate-300 rounded col-span-1"></div>
                      </div>
                      <div className="h-2 bg-slate-300 rounded"></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : svg ? (
            <Card className="h-full shadow-sm hover:shadow-md transition-shadow duration-300 hover:border-blue-300">
              <CardContent className="p-6 flex flex-col items-center justify-center h-full">
                <div
                  ref={svgRef}
                  dangerouslySetInnerHTML={{ __html: svg }}
                  className="mb-6 w-full h-full overflow-auto"
                />
                <div className="flex gap-2 flex-col md:flex-row">
                  <Button variant="outline" onClick={downloadImage}>
                    <Download className="w-4 h-4 mr-2" />
                    下载图片
                  </Button>
                  <Button variant="outline" onClick={copyImageToClipboard}>
                    <Copy className="w-4 h-4 mr-2" />
                    复制图片
                  </Button>

                  <Button
                    variant="outline"
                    onClick={async () => {
                      //copySVG
                      await navigator.clipboard.writeText(svg);
                      toast.success("SVG 已复制到剪贴板");
                    }}
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    复制 HTML
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="h-full py-8 md:py-10">
              <CardContent className="flex items-center justify-center h-full text-gray-500">
                生成的精美卡片将显示在这里
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">InstaCard例子</h2>
        <PresetTemplateGrid
          templates={presetTemplates}
          onSelect={handleTemplateSelect}
        />
      </div>
    </div>
  );
}
