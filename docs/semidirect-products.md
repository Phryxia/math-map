# 반직접곱

# 개요

**반직접곱(semidirect product)** 은 한 군이 다른 군을 비틀며 작용하는 방식을 정해 두 군으로 큰 군 하나를 만드는 방법이다. 정사각형의 대칭은 네 회전 가운데 하나를 하고 뒤집기를 할지 말지 고르는 것으로 모두 적히지만, 뒤집은 다음 돌리는 것과 돌린 다음 뒤집는 것은 회전 방향이 반대가 된다. 그래서 회전과 뒤집기를 짝으로 적은 것만으로는 곱이 정해지지 않고, 뒤집기가 회전을 어떻게 바꾸는지를 함께 알아야 한다. 반직접곱은 그 바꾸는 규칙을 준동형 하나로 적어, 두 군과 규칙에서 곱셈표 전체를 얻는다.

# 직관

정사각형을 $90^\circ$ 돌리는 회전을 $r$, 한 대각선 방향 축으로 뒤집는 것을 $s$ 로 둔다. 정사각형의 대칭 여덟 개는 $r^as^e$, $a\in\lbrace0,1,2,3\rbrace$, $e\in\lbrace0,1\rbrace$ 로 한 번씩 적힌다.

뒤집고 돌리고 다시 뒤집으면 반대 방향으로 돈 것과 같아서 $srs=r^{-1}$ 이다. 그래서 $s$ 를 $r^b$ 의 오른쪽으로 옮기면 $r^b$ 가 $r^{-b}$ 로 바뀐다. 두 원소의 곱은 다음 식이다.

$$
(r^as^e)(r^bs^f)=r^{a+(-1)^eb}s^{e+f}
$$

쌍 $(a,e)$ 로 적으면 다음 곱이 된다.

$$
(a,e)(b,f)=(a+(-1)^eb,\thinspace e+f)
$$

둘째 성분은 그냥 더하지만, 첫째 성분은 $e$ 가 $1$ 이면 $b$ 의 부호를 바꾸고 더한다. 회전군 $\mathbb Z/4$ 와 뒤집기 군 $\mathbb Z/2$ 를 성분마다 곱한 직접곱이었다면 $(a+b,\ e+f)$ 였을 것이다.

# 정의

## 외부 반직접곱

군 $N$ 의 자기동형사상 전체가 합성으로 이루는 군을 $\mathrm{Aut}(N)$ 으로 적는다. 군 $N$, $Q$ 와 준동형 $\varphi:Q\to\mathrm{Aut}(N)$ 에 대해, 집합 $N\times Q$ 에 다음 곱을 준 군을 $N$ 과 $Q$ 의 **반직접곱** $N\rtimes_\varphi Q$ 라 한다.

$$
(n,q)\cdot(n',q')=(n\thinspace\varphi_q(n'),\ qq')
$$

항등원은 $(e,e)$ 이고 $(n,q)$ 의 역원은 $(\varphi_{q^{-1}}(n^{-1}),q^{-1})$ 이다. 직관 절에서 $N=\mathbb Z/4$, $Q=\mathbb Z/2$ 이고 $\varphi_1(b)=-b$ 다. $\varphi$ 가 모든 $q$ 를 항등사상으로 보내면 반직접곱은 직접곱 $N\times Q$ 다.

## 내부 반직접곱

[군](groups.md) $G$ 의 정규부분군 $N$ 과 부분군 $H$ 가 $N\cap H=\lbrace e\rbrace$, $NH=G$ 를 만족하면 $G$ 가 $N$ 과 $H$ 의 **내부 반직접곱(internal semidirect product)** 이라 한다. 이때 $\varphi_h(n)=hnh^{-1}$ 로 두면 $(n,h)\mapsto nh$ 가 $N\rtimes_\varphi H$ 에서 $G$ 로 가는 동형사상이다. 직관 절에서 $N$ 은 회전 넷, $H=\lbrace e,s\rbrace$ 다.

# 성질

## 몫과 분할

$N\rtimes_\varphi Q$ 에서 $\lbrace(n,e)\rbrace$ 는 $N$ 과 동형인 정규부분군이고, 몫은 $Q$ 와 동형이다. 사상 $q\mapsto(e,q)$ 는 몫 사상의 역방향 준동형이다. 거꾸로 [군 확대](group-extensions.md) $1\to N\to G\to Q\to1$ 이 몫 사상의 역방향 준동형을 가지면, 곧 분할하면 $G$ 는 $N\rtimes Q$ 와 동형이다.

## 분할하지 않는 확대

$\mathbb Z/4$ 는 정규부분군 $\lbrace0,2\rbrace\cong\mathbb Z/2$ 와 몫 $\mathbb Z/2$ 를 갖는다. 위수 $2$ 인 부분군은 $\lbrace0,2\rbrace$ 하나뿐이어서 이것과 겹치지 않는 위수 $2$ 인 부분군이 없고, $\mathbb Z/4$ 는 $\mathbb Z/2$ 와 $\mathbb Z/2$ 의 반직접곱이 아니다. 사원수군(quaternion group) $Q_8=\lbrace\pm1,\pm i,\pm j,\pm k\rbrace$ 도 자명하지 않은 부분군이 모두 $-1$ 을 포함하므로 어떤 진부분군 둘의 반직접곱도 아니다.

## 위수 pq 인 군

소수 $p\gt q$ 에서 $q$ 가 $p-1$ 을 나누면 $\mathrm{Aut}(\mathbb Z/p)\cong(\mathbb Z/p)^\times$ 는 위수 $q$ 인 원소를 갖고, 그 원소로 정한 $\varphi$ 의 반직접곱 $\mathbb Z/p\rtimes\mathbb Z/q$ 는 가환이 아니다. 위수 $pq$ 인 군은 이것과 순환군 $\mathbb Z/pq$ 둘뿐이다. 위수 $21$ 이면 $3\mid6$ 이므로 $\mathbb Z/7\rtimes\mathbb Z/3$ 이 있고, $\mathbb Z/7$ 의 생성원을 $2$ 제곱하는 자기동형사상이 $\varphi$ 다.

## 예

- 이면체군 $D_n=\mathbb Z/n\rtimes\mathbb Z/2$ 에서 $\mathbb Z/2$ 는 부호를 바꾸며 작용한다.
- 아핀 변환 $x\mapsto ax+b$ 의 군은 $\mathbb R\rtimes\mathbb R^\times$ 이고, $\varphi_a(b)=ab$ 다. 두 변환을 합성하면 $(b,a)(b',a')=(b+ab',\ aa')$ 이다.
- $\mathbb R^n$ 의 등거리변환군은 평행이동과 직교변환의 반직접곱 $\mathbb R^n\rtimes O(n)$ 이다.
- [대칭군](symmetric-groups.md) $S_n$ 은 교대군 $A_n$ 과 호환 하나가 생성하는 $\mathbb Z/2$ 의 반직접곱이다.

# 활용

- 화환곱. [등불지기 군](lamplighter-groups.md)은 $\bigoplus_{\mathbb Z}\mathbb Z/2$ 와 $\mathbb Z$ 의 반직접곱이고, $\mathbb Z$ 가 첨자를 옮기며 작용한다.
- 결정군. [Bieberbach 정리](bieberbach-theorems.md)의 결정군은 평행이동의 격자를 정규부분군으로 갖고, 등거리변환군 $\mathbb R^n\rtimes O(n)$ 안에 놓인다.
- 확대의 분류. 위수가 서로소인 정규부분군과 몫을 갖는 유한군은 언제나 반직접곱이다. 이것이 군 확대 문서의 Schur–Zassenhaus 정리다.
- [등거리변환군](isometry-groups.md)과 [Coxeter 군](coxeter-groups.md)의 구조를 평행이동 부분과 고정점을 갖는 부분으로 나누어 적을 때 쓴다.

# 연관 문서

## 선수지식

- [군 작용](group-actions.md)

## 더 알아보기

- [등불지기 군](lamplighter-groups.md)

#group_theory #algebra
