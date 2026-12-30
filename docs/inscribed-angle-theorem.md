# 원주각 정리

# 개요

**원주각 정리(inscribed angle theorem)** 는 원 위의 한 점에서 같은 현의 두 끝을 바라본 각이, 원의 중심에서 그 현을 바라본 각의 절반이라는 정리다. 반지름 $5$ 인 원 위의 두 점 $A$, $B$ 를 원 위의 다른 점들에서 바라보면, 점을 옮길 때마다 보이는 각이 달라질 것 같지만 계산해 보면 같은 쪽의 점에서는 모두 같다.

원주각 정리는 이 각을 중심각 하나로 정해, 네 점이 한 원 위에 있는지를 각의 비교로 판정하게 한다.

# 직관

원점 $O$ 를 중심으로 하는 반지름 $5$ 인 원 위에 $A=(5,0)$, $B=(0,5)$ 를 잡는다. 중심에서 본 각 $\angle AOB$ 는 $90^\circ$ 다.

원 위의 점 $P=(-3,4)$ 에서 두 점을 바라본다. $\overrightarrow{PA}=(8,-4)$, $\overrightarrow{PB}=(3,1)$ 이고, [내적 공간](inner-product-spaces.md)의 각 공식으로 다음 값이 나온다.

$$
\cos\angle APB=\frac{24-4}{\sqrt{80}\sqrt{10}}=\frac{1}{\sqrt 2}
$$

$\angle APB=45^\circ$ 다. $P$ 를 $(-5,0)$ 으로 옮기면 $\overrightarrow{PA}=(10,0)$, $\overrightarrow{PB}=(5,5)$ 이고, $(0,-5)$ 로 옮기면 $(5,5)$, $(0,10)$ 이다. 두 경우 모두 각이 $45^\circ$ 다.

$A$ 와 $B$ 사이의 짧은 호 위에 있는 $Q=(3,4)$ 에서는 $\overrightarrow{QA}=(2,-4)$, $\overrightarrow{QB}=(-3,1)$ 이고 코사인이 $-10/\sqrt{200}=-1/\sqrt 2$ 이라 $\angle AQB=135^\circ$ 다. 이 값은 $180^\circ-45^\circ$ 다.

![원점 O 가 중심인 원 위에 점 A, B, P, Q 가 있고, 초록 선분 OA, OB 가 중심각을, 파란 선분 PA, PB 가 긴 호 쪽의 원주각을, 빨간 점선 QA, QB 가 짧은 호 쪽의 원주각을 이룬다](figures/inscribed-angle-theorem-circle.svg)

그림에서 초록 선분이 이루는 중심각은 $90^\circ$, 파란 선분이 이루는 각은 그 절반인 $45^\circ$ 다. 빨간 점선이 이루는 각은 $A$ 와 $B$ 를 반대쪽 호에서 본 것이라 $135^\circ$ 다.

# 정의

## 원주각과 중심각

$O$ 를 중심으로 하는 원 위에 서로 다른 두 점 $A$, $B$ 가 있으면 원은 두 호로 나뉜다. 한 호 위의 점 $P$ 에 대해 $\angle APB$ 를 반대쪽 호의 **원주각(inscribed angle)** 이라 하고, 그 반대쪽 호를 중심 $O$ 에서 바라본 각을 그 호의 **중심각(central angle)** 이라 한다. 호가 반원보다 길면 중심각은 $180^\circ$ 보다 크다.

직관 절의 $P$ 는 긴 호 위에 있고, $\angle APB$ 는 짧은 호의 원주각이며 중심각은 $90^\circ$ 다. $Q$ 는 짧은 호 위에 있고, $\angle AQB$ 는 긴 호의 원주각이며 중심각은 $270^\circ$ 다.

# 성질

## 원주각 정리

원주각은 같은 호의 중심각의 절반이다.

증명은 $P$ 를 지나는 지름의 다른 끝을 $D$ 로 잡는 데서 시작한다. $OP=OA$ 이므로 삼각형 $OPA$ 는 이등변삼각형이고, 두 밑각이 같다. 삼각형의 외각은 이웃하지 않은 두 내각의 합이므로 $\angle AOD=2\angle APD$ 이다. 같은 방법으로 $\angle BOD=2\angle BPD$ 이다. $O$ 가 각 $APB$ 안에 있으면 두 식을 더하고, 밖에 있으면 빼서 $\angle AOB=2\angle APB$ 를 얻는다.

## Thales 정리

$AB$ 가 지름이면 중심각이 $180^\circ$ 이므로 원주각은 $90^\circ$ 다. 이것을 **Thales 정리(Thales's theorem)** 라 한다. 반지름 $5$ 인 원에서 $A=(-5,0)$, $B=(5,0)$, $P=(3,4)$ 이면 $\overrightarrow{PA}\cdot\overrightarrow{PB}=(-8)(2)+(-4)(-4)=0$ 이다.

## 한 원 위의 네 점

같은 호의 원주각은 모두 같고, 반대쪽 호에서 본 원주각과 더하면 $180^\circ$ 다. 두 중심각의 합이 $360^\circ$ 이기 때문이다. 직관 절의 $45^\circ$ 와 $135^\circ$ 가 이 경우다.

역도 성립한다. 직선 $AB$ 의 같은 쪽에 있는 두 점 $C$, $D$ 에서 $\angle ACB=\angle ADB$ 이면 $A$, $B$, $C$, $D$ 는 한 원 위에 있다. 볼록 사각형의 네 꼭짓점이 한 원 위에 있는 것은 마주 보는 두 각의 합이 $180^\circ$ 인 것과 동치다.

두 직선 사이의 각을 $180^\circ$ 를 법으로 재는 유향각(directed angle)으로 쓰면, 네 점이 한 원 위에 있다는 조건이 점의 배치와 상관없이 $\angle(CA,CB)=\angle(DA,DB)$ 하나로 적힌다.

## 접선과 현이 이루는 각

$P$ 를 원을 따라 $A$ 로 보내면 직선 $PA$ 는 $A$ 에서 그은 접선으로 간다. 그러므로 이 접선과 현 $AB$ 가 이루는 각은 그 사이 호의 중심각의 절반이다.

# 활용

- 사인 법칙. 외접원의 반지름이 $R$ 인 삼각형에서 변 $a$ 를 마주 보는 각을 $\alpha$ 라 하면, $a$ 의 한 끝을 지나는 지름을 그어 Thales 정리와 원주각 정리를 쓰면 $a=2R\sin\alpha$ 가 나온다.
- [Simson 직선](simson-line.md). Simson 직선의 증명은 원 위의 점, 꼭짓점 하나, 수선의 발 두 개가 Thales 정리로 한 원 위에 있다는 것과 그 원에서 원주각이 같다는 것을 쓴다.
- [Miquel 정리](miquel-theorem.md). Miquel 정리는 유향각으로 쓴 원주각 정리를 여러 번 써서 원 세 개가 한 점에서 만난다는 것을 보인다.
- [Delaunay 삼각분할](delaunay-triangulation.md). Delaunay 삼각분할의 대각선 뒤집기 판정은 볼록 사각형의 마주 보는 두 각의 합을 $180^\circ$ 와 비교하는 것이다.

# 연관 문서

## 선수지식

- [내적 공간](inner-product-spaces.md)

## 더 알아보기

- [Simson 직선](simson-line.md)
- [나비 정리](butterfly-theorem.md)

#algebra #linear_algebra
