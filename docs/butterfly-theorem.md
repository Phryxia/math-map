# 나비 정리

# 개요

**나비 정리(butterfly theorem)** 는 원의 현 $PQ$ 의 중점 $M$ 을 지나는 두 현 $AB$, $CD$ 를 그으면, 현 $AD$ 와 $BC$ 가 $PQ$ 와 만나는 두 점 $X$, $Y$ 의 가운데가 다시 $M$ 이라는 정리다[^1]. 두 현을 아무렇게나 기울여도 네 점 $A,B,C,D$ 가 만드는 나비 모양의 날개가 $PQ$ 를 $M$ 에서 같은 거리만큼 자른다. 증명은 [원주각 정리](inscribed-angle-theorem.md)로 닮은 삼각형을 만들어 길이의 비를 옮기는 계산이고, $M$ 이 중점이 아닐 때 같은 계산이 $X$, $Y$ 의 자리를 주는 식으로 이어진다.

# 직관

중심이 $(0,1)$ 이고 반지름이 $\sqrt5$ 인 원은 $x$ 축과 $P=(-2,0)$, $Q=(2,0)$ 에서 만나고, 현 $PQ$ 의 중점은 원점 $M$ 이다. $M$ 을 지나는 직선 $y=x$ 는 원과 $A=(2,2)$, $B=(-1,-1)$ 에서 만나고, 직선 $y=3x$ 는 $C=(1,3)$, $D=(-\tfrac25,-\tfrac65)$ 에서 만난다.

$A$ 와 $D$ 를 잇는 직선은 $A$ 에서 $D$ 쪽으로 $\tfrac58$ 만큼 갔을 때 높이가 $0$ 이 되므로 $X=(\tfrac12,0)$ 에서 $x$ 축을 지난다. $B$ 와 $C$ 를 잇는 직선은 $B$ 에서 $\tfrac14$ 만큼 갔을 때 높이가 $0$ 이므로 $Y=(-\tfrac12,0)$ 을 지난다. 두 점이 $M$ 에서 똑같이 $\tfrac12$ 떨어져 있다.

두 현의 기울기를 바꿔도 이 대칭은 깨지지 않는다. 그런데 $X$ 와 $Y$ 는 서로 다른 두 직선에서 따로 정해지므로, 대칭이 왜 생기는지는 좌표만 봐서는 보이지 않는다. 원주각이 같은 두 삼각형이 길이의 비를 한쪽 날개에서 다른 쪽 날개로 옮겨 준다는 것이 그 까닭이다.

# 정의

원 위의 서로 다른 두 점 $P$, $Q$ 를 잇는 선분을 현이라 한다. 현 $PQ$ 위의 점 $M$ 을 지나는 두 현 $AB$, $CD$ 를 긋고, 직선 $AD$ 와 직선 $PQ$ 의 교점을 $X$, 직선 $BC$ 와 직선 $PQ$ 의 교점을 $Y$ 라 한다. 이 그림에서 나비 정리는 다음 주장이다.

$$
PM=MQ\quad\Longrightarrow\quad MX=MY
$$

직관 절의 그림에서 $PM=MQ=2$ 이고 $MX=MY=\tfrac12$ 다.

# 성질

## 교차하는 현의 곱

증명에 먼저 쓰는 사실이 있다. 원 안의 점 $X$ 에서 두 현 $AD$ 와 $PQ$ 가 만나면 다음이 성립한다.

$$
XA\cdot XD=XP\cdot XQ
$$

삼각형 $XAP$ 와 $XQD$ 를 본다. $X$ 에서의 두 각은 맞꼭지각이라 같고, $\angle XAP=\angle DAP$ 와 $\angle XQD=\angle PQD$ 는 둘 다 호 $PD$ 를 바라보는 원주각이라 같다. 두 삼각형이 닮았으므로 $XA:XQ=XP:XD$ 이고, 이것이 위 등식이다. 직관 절의 $X=(\tfrac12,0)$ 에서 $XP\cdot XQ=\tfrac52\cdot\tfrac32=\tfrac{15}4$ 이고, $XA=\tfrac52$, $XD=\tfrac32$ 의 곱도 $\tfrac{15}4$ 다.

## 증명

$x=MX$, $y=MY$, $a=PM=MQ$ 라 한다. $X$ 에서 직선 $AB$ 와 $CD$ 에 내린 수선의 발을 $X_1$, $X_2$ 라 하고, $Y$ 에서 같은 두 직선에 내린 수선의 발을 $Y_1$, $Y_2$ 라 한다[^1]. 네 쌍의 닮은 직각삼각형이 생긴다.

- $MXX_1$ 과 $MYY_1$: $M$ 에서의 각이 맞꼭지각이므로 닮았고, $x:y=XX_1:YY_1$ 이다.
- $MXX_2$ 와 $MYY_2$: 같은 이유로 $x:y=XX_2:YY_2$ 다.
- $AXX_1$ 과 $CYY_2$: $\angle XAX_1=\angle DAB$ 와 $\angle YCY_2=\angle DCB$ 가 둘 다 호 $DB$ 를 바라보는 원주각이므로 닮았고, $XX_1:YY_2=AX:CY$ 다.
- $DXX_2$ 와 $BYY_1$: $\angle XDX_2=\angle ADC$ 와 $\angle YBY_1=\angle ABC$ 가 둘 다 호 $AC$ 를 바라보는 원주각이므로 닮았고, $XX_2:YY_1=DX:BY$ 다.

처음 두 비를 곱하고 나머지 두 비를 쓰면 다음을 얻는다.

$$
\frac{x^2}{y^2}=\frac{XX_1}{YY_1}\cdot\frac{XX_2}{YY_2}=\frac{XX_1}{YY_2}\cdot\frac{XX_2}{YY_1}=\frac{AX\cdot DX}{CY\cdot BY}
$$

교차하는 현의 곱으로 분자는 $XP\cdot XQ=(a-x)(a+x)$ 이고 분모는 $YP\cdot YQ=(a+y)(a-y)$ 다.

$$
\frac{x^2}{y^2}=\frac{a^2-x^2}{a^2-y^2}
$$

분모를 없애면 $x^2a^2-x^2y^2=y^2a^2-x^2y^2$ 이므로 $x^2=y^2$ 이고, $x=y$ 다.

## 중점이 아닐 때

$PM=a$, $MQ=b$ 가 다르면 같은 계산의 마지막 단계만 바뀐다. $X$ 가 $M$ 과 $P$ 사이, $Y$ 가 $M$ 과 $Q$ 사이에 있으면 $XP\cdot XQ=(a-x)(b+x)$, $YP\cdot YQ=(a+y)(b-y)$ 이므로 다음이 성립한다.

$$
x^2(a+y)(b-y)=y^2(a-x)(b+x)
$$

전개하면 $ab(x^2-y^2)=xy(a-b)(x+y)$ 이고, 양변을 $(x+y)\thinspace abxy$ 로 나누면 다음 식이 된다.

$$
\frac1x-\frac1y=\frac1a-\frac1b
$$

$a=b$ 이면 오른쪽이 $0$ 이라 $x=y$ 로 돌아온다. $M$ 이 $P$ 쪽으로 치우쳐 $a\lt b$ 이면 $x\lt y$ 다.

# 활용

원을 타원이나 쌍곡선 같은 [원뿔곡선](conic-sections.md)으로 바꿔도 같은 결론이 성립한다. $PQ$ 를 $x$ 축, $M$ 을 원점에 둔다. 네 점 $A,B,C,D$ 를 지나는 원뿔곡선은 처음 곡선의 식과 두 직선 $AB$, $CD$ 의 식을 곱한 것의 일차결합으로 적히고, 두 직선 $AD$, $BC$ 의 식을 곱한 것도 그 가운데 하나다. $x$ 축 위에서 처음 곡선의 식은 두 근이 $\pm a$ 인 이차식이라 $x$ 의 짝함수이고, 원점을 지나는 두 직선의 곱은 $x^2$ 의 상수배다. 그래서 일차결합도 $x$ 축 위에서 짝함수이고, 그 두 근인 $X$, $Y$ 가 원점에 대해 대칭이다.

[^1]: Butterfly theorem, Wikipedia. https://en.wikipedia.org/wiki/Butterfly_theorem

# 연관 문서

## 선수지식

- [원주각 정리](inscribed-angle-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algebra #linear_algebra
